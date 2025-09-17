export default class GetTiqueteraById{
    constructor(tiqueteraRepositoryMongo) {
      this.tiqueteraRepositoryMongo = tiqueteraRepositoryMongo;
    }
  
    async execute(id) {
      return await this.tiqueteraRepositoryMongo.findById(id);
    }
}