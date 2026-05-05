import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

export type ToolRegister = (server: McpServer) => void;
const toolRegisters: ToolRegister[] = [];
export function registerTool(fn: ToolRegister) {
  toolRegisters.push(fn);
}

export function runMcpServer(): McpServer {
  const server = new McpServer({
    name: "mcp-home-server",
    version: "1.0.0",
  });
  toolRegisters.forEach((register) => register(server));

  return server;
}

const transport = new StdioServerTransport();
await runMcpServer().connect(transport);
console.log("MCP server running");
