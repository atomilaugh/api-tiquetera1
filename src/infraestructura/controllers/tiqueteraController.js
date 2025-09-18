// Importamos el repositorio de MongoDB para tiqueteras
import TiqueteraRepositoryMongo from "../../infraestructura/repositories/tiqueteraRepositoryMongo.js";
// Importamos los casos de uso necesarios
import CreateTiquetera from "../../application/use-cases/tiquteras/CreateTiquetera.js";
import GetTiquetera from "../../application/use-cases/tiquteras/GetTiquetera.js";
import UpdateTiquetera from "../../application/use-cases/tiquteras/UpdateTiquetera.js";
import DeleteTiquetera from "../../application/use-cases/tiquteras/DeleteTiquetera.js";

// Controlador para manejar las solicitudes relacionadas con las tiqueteras
class TiqueteraController {
    constructor() {
        this.tiqueteraRepositoryMongo = new TiqueteraRepositoryMongo();
        this.createUseCase = new CreateTiquetera(this.tiqueteraRepositoryMongo);
        this.getUseCase = new GetTiquetera(this.tiqueteraRepositoryMongo);
        this.updateUseCase = new UpdateTiquetera(this.tiqueteraRepositoryMongo);
        this.deleteUseCase = new DeleteTiquetera(this.tiqueteraRepositoryMongo);
    }

    // Método para crear una nueva tiquetera
    async create(req, res) {
        try {
            const tiquetera = await this.createUseCase.execute(req.body);
            res.status(201).json(tiquetera);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Método para obtener una tiquetera por su ID
    async getById(req, res) {
        try {
            const tiquetera = await this.getUseCase.execute(req.params.id);
            if (tiquetera) {
                res.status(200).json(tiquetera);
            } else {
                res.status(404).json({ message: "Tiquetera not found" });
            }
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Método para actualizar una tiquetera existente
    async update(req, res) {
        try {
            const tiquetera = await this.updateUseCase.execute(req.params.id, req.body);
            res.status(200).json(tiquetera);
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

    // Método para eliminar una tiquetera
    async delete(req, res) {
        try {
            await this.deleteUseCase.execute(req.params.id);
            res.status(204).send();
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}

// Exportamos una instancia del controlador
export default new TiqueteraController();       