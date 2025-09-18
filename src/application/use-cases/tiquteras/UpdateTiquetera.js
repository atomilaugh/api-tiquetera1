export default class UpdateTiquetera {
    constructor(tiqueteraRepositoryMongo) {
        this.tiqueteraRepositoryMongo = tiqueteraRepositoryMongo;
    }

    async execute(id, data) {
        const tiquetera = await this.tiqueteraRepositoryMongo.getById(id);  
        if (!tiquetera) {
            throw new Error("Tiquetera no encontrada");
        }
        Object.assign(tiquetera, data);
        return await this.tiqueteraRepositoryMongo.update(id, tiquetera);
    }
}