import { CategoriaController } from '../controllers/CategoriaController.js';
import express from 'express';

const pathCategoria = '/categorias'


export default function categoriasRoutes(getController) {
    const router = express.Router();

    router.get(pathCategoria, (req,res, next) => {
        getController(CategoriaController).obtenerCategorias(req,res, next);
    });

    router.get(`${pathCategoria}/:id`, (req,res) => {
        getController(CategoriaController).obtenerCategoriaPorId(req,res);
    });

    router.post(pathCategoria, (req,res) => {
        getController(CategoriaController).crearCategoria(req,res);
    });

    return router;
}