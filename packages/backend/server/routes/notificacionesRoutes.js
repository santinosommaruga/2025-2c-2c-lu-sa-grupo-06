import { NotificacionController } from '../controllers/NotificacionController.js';  
import express from 'express';

const pathNotificacion = '/notificaciones'


export default function pedidosRoutes(getController) {
    const router = express.Router();

    router.get(pathNotificacion + "/usuario/:id", (req,res) => {  // /notificaciones/usuario/:id?leidas=true o false
        getController(NotificacionController).obtenerNotificaciones(req,res);
    });

    router.patch(pathNotificacion + "/leida/:id", (req, res) => {
        getController(NotificacionController).marcarComoLeida(req,res);
    });

    return router;
}
