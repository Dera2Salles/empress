import OpenAI from "openai";
import { Client } from "@modelcontextprotocol/sdk/client";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

let mcp_client: Client | null = null;

export async function createMcpCLient(): Promise<Client> {
  if (mcp_client) return mcp_client;

  const stdio_transport = new StdioClientTransport({
    command: "bun",
    args: ["run", "src/config/mcp.ts"],
  });
  mcp_client = new Client({ name: "ai-agent", version: "1.0.0" });
  await mcp_client.connect(stdio_transport);
  return mcp_client;
}
