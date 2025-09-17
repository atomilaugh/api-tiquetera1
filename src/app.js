import express from "express";
import tiqueteraRoutes from "./infraestructura/routes/tiqueteraRoutes.js";
import connectDB from "./config/database.js";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Middleware para parsear JSON
app.use(express.json());

// Conectamos a la base de datos
connectDB();

// Usamos las rutas de tiqueteras
app.use("/api/tiqueteras", tiqueteraRoutes);

export default app; // Exportamos la aplicación para usarla en server.js
