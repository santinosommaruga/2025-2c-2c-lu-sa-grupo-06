import { z } from "zod";

export class NotificacionController{
    constructor(NotificacionService){
        this.NotificacionService = NotificacionService;
    }

    
    async obtenerNotificaciones(req, res) {
        const idUsuario = req.params.id
        const leidas = req.query

        const notificaciones = await this.NotificacionService.obtenerNotificacionesLeidasDeUsuario(idUsuario, leidas)
        if (notificaciones === null) {
            return res.status(204).send()
        }
        res.status(200).json(notificaciones)
    }

    async marcarComoLeida(req, res){
        const idNotificacion = req.params.id

        const notificacion = await this.NotificacionService.marcarComoLeida(idNotificacion)
        if (notificacion === null) {
            return res.status(204).send()
        }
        res.status(200).json(notificacion)
    }


}