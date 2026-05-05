import OpenAI from "openai";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { openrouter } from "../config/openrouter.js";
import { createMcpCLient } from "./client.js";

function toOpenRouter(
  mcpTools: Awaited<ReturnType<Client["listTools"]>>["tools"],
): OpenAI.Chat.ChatCompletionTool[] {
  return mcpTools.map((tool) => ({
    type: "function",
    function: {
      name: tool.name,
      description: tool.description ?? "",
      parameters: tool.inputSchema,
    },
  }));
}

export async function runAgent(
  userMessage: string,
  model: string = "google/gemma-4-31b-it:free",
  system?: string,
): Promise<string> {
  const mcp_client = await createMcpCLient();

  try {
    const { tools: mcpTools } = await mcp_client.listTools();
    const openrouterTools = toOpenRouter(mcpTools);

    const messages: OpenAI.Chat.ChatCompletionMessageParam[] = [
      ...(system ? [{ role: "system" as const, content: system }] : []),
      { role: "user", content: userMessage },
    ];

    let maxTurns = 3;

    while (maxTurns-- > 0) {
      const response = await openrouter.chat.completions.create({
        model,
        tools: openrouterTools,
        tool_choice: "auto",
        messages,
      });

      const choice = response.choices[0];
      const assistantMessage = choice?.message;
      messages.push(
        assistantMessage as OpenAI.Chat.Completions.ChatCompletionMessage,
      );

      if (
        choice?.finish_reason === "stop" ||
        !assistantMessage?.tool_calls?.length
      ) {
        return assistantMessage?.content ?? "";
      }

      for (const tool_call of assistantMessage.tool_calls) {
        if (tool_call.type !== "function") continue;

        const args = JSON.parse(tool_call.function.arguments);
        const tool_result = await mcp_client.callTool({
          name: tool_call.function.name,
          arguments: args,
        });

        type McpTextContent = { type: "text"; text: string };

        const result_text = (tool_result.content as McpTextContent[])
          .filter((c) => c.type === "text")
          .map((c) => c.text)
          .join("\n");

        messages.push({
          role: "tool",
          tool_call_id: tool_call.id,
          content: result_text,
        });
      }
    }
    return "Nombre maximum de tours agent atteint.";
  } catch (error) {
    console.error("Error in runAgent:", error);
    throw error;
  }
}
