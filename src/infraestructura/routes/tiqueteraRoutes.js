import { Router } from "express";
import tiqueteraController from "../controllers/tiqueteraController.js";

const router = Router();
const { create, getTiquetera, updaTetiquetera, deleteTiquetera } = tiqueteraController;
router.post("/", create);
router.get("/:id", getTiquetera);
router.put("/:id", updaTetiquetera);
router.delete("/:id", deleteTiquetera);


export default router;    