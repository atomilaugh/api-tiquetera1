// Importamos Mongoose para manejar MongoDB
import mongoose from 'mongoose';
const { Schema, model } = mongoose;

// Definimos el esquema para la colección de tiqueteras
const tiqueteraSchema = new Schema({
    nrotiquetera: { type: String, required: true, unique: true },
    cliente: { type: String, required: true },
    saldo: { type: Number, required: true },
    totalTransacciones: { type: Number, required: true },
    observaciones: { type: [String], default: [] }
}, { timestamps: true });

// Creamos el modelo basado en el esquema
const TiqueteraModel = model('Tiquetera', tiqueteraSchema);

// Repositorio para manejar las operaciones de la base de datos
export default class TiqueteraRepositoryMongo {
    async create(tiquetera) {
        const newTiquetera = new TiqueteraModel(tiquetera);
        return await newTiquetera.save();
    }

    async getById(id) {
        return await TiqueteraModel.findById(id);
    }

    async update(id, data) {
        return await TiqueteraModel.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return await TiqueteraModel.findByIdAndDelete(id);
    }
}      
    