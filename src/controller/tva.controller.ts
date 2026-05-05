import type { Request, Response } from "express";
import { getTva } from "../service/get_tva";

export function tva_controller(req: Request, res: Response) {
  return res.send(getTva(2));
}
