import { UsuarioController } from '../controllers/UsuarioController.js';
import express from 'express';
import { verificarToken } from '../middlewares/authMiddleware.js';

const pathUsuario = '/usuarios';

export default function usuariosRoutes(getController) {
    const router = express.Router();

    router.post(`${pathUsuario}/register`, (req, res) => {
        getController(UsuarioController).registerUsuario(req, res);
    });

    router.post(`${pathUsuario}/login`, (req, res) => {
        getController(UsuarioController).loginUsuario(req, res);
    });

    router.get(`${pathUsuario}/perfil`, verificarToken ,(req, res) => {
        getController(UsuarioController).obtenerPerfil(req, res);
    });

    router.put(`${pathUsuario}/perfil`, verificarToken ,(req, res) => {
        getController(UsuarioController).actualizarPerfil(req, res);
    });


    return router;
}