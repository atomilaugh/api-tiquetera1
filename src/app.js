import express from "express";
import tiqueteraRoutes from "./infraestructura/routes/tiqueteraRoutes.js";

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Rutas
app.use("/api/tiqueteras", tiqueteraRoutes);

export default app;
