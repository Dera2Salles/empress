import { registerTool } from "../server/mcp";
import * as z from "zod/v4";
import { getTva } from "../service/get_tva";

registerTool((server) => {
  server.registerTool(
    "get_tva",
    {
      description: "calculat tva from the database",
      inputSchema: z.object({ price: z.number() }),
    },
    async ({ price }) => {
      const result = getTva(price);
      return {
        content: [{ type: "text", text: `Le résultat est ${result}` }],
      };
    },
  );
});
