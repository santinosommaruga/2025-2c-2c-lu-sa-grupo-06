import { UsuarioController } from '../controllers/UsuarioController.js';
import express from 'express';

const pathUsuario = '/usuarios';

export default function usuariosRoutes(getController) {
    const router = express.Router();

    router.post(`${pathUsuario}/register`, (req, res) => {
        getController(UsuarioController).registerUsuario(req, res);
    });

    router.post(`${pathUsuario}/login`, (req, res) => {
        getController(UsuarioController).loginUsuario(req, res);
    });


    return router;
}