import * as z from "zod/v4";
import { registerTool } from "../server/mcp";

registerTool((server) => {
  server.registerTool(
    "greet",
    {
      description: "greet someone by name ",
      inputSchema: z.object({ name: z.string() }),
    },
    async ({ name }) => ({
      content: [{ type: "text", text: `Hello from ${name}` }],
    }),
  );
});
