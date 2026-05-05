import { Router } from "express";
import { chat_controller } from "../controller/chat.controller";

const router = Router();
router.post("/chat", chat_controller);

export default router;
