import { Categoria } from "../entities/Producto/Categoria.js"
import { CategoriaModel } from "../schemas/CategoriaSchema.js"

export class CategoriaRepository {
    constructor() {
       this.model = CategoriaModel
    }

    async create(categoriaData) {
        const categoria = new this.model(categoriaData)
        return await categoria.save()
    }

    async findAll() {
        return await this.model.find()
    }

    async findById(id) {
        return await this.model.findById(id)
    }
}