import { Router } from "express";
import tiqueteraController from "../controllers/tiqueteraController.js";

const router = Router();

// Ruta para crear una nueva tiquetera
router.post("/", tiqueteraController.create);

// Ruta para obtener una tiquetera por su ID
router.get("/:id", tiqueteraController.getById);

// Ruta para actualizar una tiquetera existente
router.put("/:id", tiqueteraController.update);

// Ruta para eliminar una tiquetera
router.delete("/:id", tiqueteraController.delete);

export default router;