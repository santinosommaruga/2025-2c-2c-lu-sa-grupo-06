import { z } from "zod";

export class NotificacionController{
    constructor(NotificacionService){
        this.NotificacionService = NotificacionService;
    }

    
    async obtenerNotificaciones(req, res) {
        const idUsuario = req.params.id
        const boolLeidas = marcarComoLeidaSchema.safeParse(req.query)
        if (!boolLeidas.success) {
            return res.status(400).json({ errores: boolLeidas.error.errors })
        }

        const notificaciones = await this.NotificacionService.obtenerNotificacionesLeidasDeUsuario(idUsuario, boolLeidas.data.leidas)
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

const marcarComoLeidaSchema = z.object({
    leidas: z.string().transform((val) => val === "true")
});
