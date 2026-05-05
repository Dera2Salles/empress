import type { Request, Response } from "express";
import { runAgent } from "../client/agent";

export async function chat_controller(req: Request, res: Response) {
  const { prompt } = req.body;
  const result = await runAgent(prompt);
  res.json({ result });
}
