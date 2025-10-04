import { NotificacionController } from '../controllers/NotificacionController.js';  
import express from 'express';

const pathNotificacion = '/notificaciones'


export default function pedidosRoutes(getController) {
    const router = express.Router();

    router.get("/usuario" + pathNotificacion + "/:id", (req,res) => {  // /usuario/notificaciones/:id?leidas=true o false
        getController(NotificacionController).obtenerNotificaciones(req,res);
    });

    router.patch("/leida" + pathNotificacion + "/:id", (req, res) => {
        getController(NotificacionController).marcarComoLeida(req,res);
    });

    return router;
}
