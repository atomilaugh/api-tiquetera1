// Importamos Mongoose para conectarnos a MongoDB
import mongoose from 'mongoose';

// Configuración de la conexión a la base de datos
const dbConfig = {
    uri: 'mongodb://localhost:27017/tiqueteradb', // Cambia esto según tu configuración
    options: {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    },
};

// Función para conectar a la base de datos
export const connectToDatabase = async () => {
    try {
        await mongoose.connect(dbConfig.uri, dbConfig.options);
        console.log('Conectado a la base de datos MongoDB');
    } catch (error) {
        console.error('Error al conectar a la base de datos:', error);
        process.exit(1); // Salir del proceso con error
    }
};

// Exportamos el objeto de configuración por si es necesario en otros módulos
export default dbConfig;    
// --- IGNORE ---