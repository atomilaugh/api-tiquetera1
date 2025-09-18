export default class DeleteTiquetera {
    constructor(tiqueteraRepositoryMongo) {
      this.tiqueteraRepositoryMongo = tiqueteraRepositoryMongo;
    }

    async execute(id) {
      return await this.tiqueteraRepositoryMongo.delete(id);
    }
    
}
  