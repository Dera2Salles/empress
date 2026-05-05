import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export type ToolRegister = (server: McpServer) => void;
const toolRegisters: ToolRegister[] = [];
export function registerTool(fn: ToolRegister) {
  toolRegisters.push(fn);
}

export async function runMcpServer(): Promise<McpServer> {
  const server = new McpServer({
    name: "mcp-home-server",
    version: "1.0.0",
  });
  toolRegisters.forEach((register) => register(server));
  const transport = new StdioServerTransport();
  await server.connect(transport);

  return server;
}

if (import.meta.main) {
  await import("../tools/greet.tool");
  await import("../tools/tva.tools");
  runMcpServer().then(() => {
    console.error("MCP server running on stdio");
  }).catch((error) => {
    console.error("Failed to start MCP server:", error);
    process.exit(1);
  });
}
