export default class GetTiquetera {
    constructor(tiqueteraRepositoryMongo) {
      this.tiqueteraRepositoryMongo = tiqueteraRepositoryMongo;
    }
  
    async execute() {
      return await this.tiqueteraRepositoryMongo.getAll();
    }
}