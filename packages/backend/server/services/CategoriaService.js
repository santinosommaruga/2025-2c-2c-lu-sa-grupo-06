import { CategoriaRepository } from "../models/repositories/CategoriaRepository.js";

export class CategoriaService {
    constructor(CategoriaRepository) {
        this.CategoriaRepository = CategoriaRepository;
    }

    async obtenerCategorias() {
        const categorias = await this.CategoriaRepository.findAll();
        return categorias;
    }

    async obtenerCategoriaPorId(categoriaId) {
        const categoria = await this.CategoriaRepository.findById(categoriaId);
        return categoria;
    }

    async crearCategoria(nombre) {
        const nuevaCategoria = await this.CategoriaRepository.create({ nombre });
        return nuevaCategoria;
    }

}