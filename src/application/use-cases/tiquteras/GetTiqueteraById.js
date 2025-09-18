export default class GetTiquetera{
    constructor(tiqueteraRepositoryMongo) {
        this.tiqueteraRepositoryMongo = tiqueteraRepositoryMongo;
    } 

    async execute(id) {
        return await this.tiqueteraRepositoryMongo.getById(id);
    }
}

