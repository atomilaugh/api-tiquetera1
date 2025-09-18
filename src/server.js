import mongoose from "mongoose";
import express from "express";
import bodyParser from "body-parser";
import tiqueteraRoutes from "./infraestructura/routes/tiqueteraRoutes.js";
import { connectToDatabase } from "./config/database.js";

// Configuramos Mongoose para usar las promesas nativas de JavaScript
mongoose.Promise = global.Promise;

// Conectamos a la base de datos
connectToDatabase();

// Creamos la aplicación de Express
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear el cuerpo de las solicitudes como JSON
app.use(bodyParser.json());

// Usamos las rutas definidas para las tiqueteras
app.use("/api/tiqueteras", tiqueteraRoutes);

// Iniciamos el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

export default app;
// Exportamos la aplicación para pruebas o uso en otros módulos