import { Router } from "express";
import { tva_controller } from "../controller/tva.controller";

const router = Router();

router.get("/tva", tva_controller);

export default router;
