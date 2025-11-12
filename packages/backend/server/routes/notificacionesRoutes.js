import { NotificacionController } from '../controllers/NotificacionController.js';  
import express from 'express';
import { verificarToken } from '../middlewares/authMiddleware.js';

const pathNotificacion = '/notificaciones'


export default function notificacionesRoutes(getController) {
    const router = express.Router();

    router.get(pathNotificacion, verificarToken, async (req,res) => {  // /notificaciones/usuario/:id?leidas=true o false
        await getController(NotificacionController).obtenerNotificaciones(req,res);
    });

    router.patch(pathNotificacion + "/leida/:id", async (req, res) => {
        await getController(NotificacionController).marcarComoLeida(req,res);
    });

    return router;
}
