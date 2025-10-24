import { CategoriaController } from '../controllers/CategoriaController.js';
import express from 'express';

const pathCategoria = '/categorias'


export default function categoriasRoutes(getController) {
    const router = express.Router();

    router.get(pathCategoria, (req,res) => {
        getController(CategoriaController).obtenerCategorias(req,res);
    });

    router.post(pathCategoria, (req,res) => {
        getController(CategoriaController).crearCategoria(req,res);
    });

    return router;
}