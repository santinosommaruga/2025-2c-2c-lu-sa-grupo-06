import { z } from "zod";

export class NotificacionController{
    constructor(NotificacionService){
        this.NotificacionService = NotificacionService;
    }

    
    async obtenerNotificaciones(req, res) {
        const idUsuario = req.user.id
        const validacionLeidas = marcarComoLeidaSchema.safeParse(req.query)
        if (!validacionLeidas.success) {
            return res.status(400).json({ errores: validacionLeidas.error.errors }) //en caso de error de formato
        }

        const boolLeidas = validacionLeidas.data.leidas;

        const notificaciones = await this.NotificacionService.obtenerNotificacionesDeUsuario(idUsuario, boolLeidas)
        
        if(notificaciones){
            res.status(200).json({
                data: notificaciones.map(notificacion => ({
                    id: notificacion.id,
                    usuario: notificacion.usuarioDestino.id,
                    nombreUsuario: notificacion.usuarioDestino.nombre,
                    tipo: notificacion.usuarioDestino.tipo,
                    mensaje: notificacion.mensaje,
                    fechaAlta: notificacion.fechaAlta,
                    leida: notificacion.leida,
                    fechaLeida: notificacion.fechaLeida,
                }))
            })
        } else{
            return res.status(204).send({ error: "No se pudieron obtener las notificaciones" });
        }
        
    }

    async marcarComoLeida(req, res){
        const idNotificacion = req.params.id

        const notificacion = await this.NotificacionService.marcarComoLeida(idNotificacion)
        
        if(notificacion){
            res.status(200).json({
                id: notificacion.id,
                leida: notificacion.leida,
                fechaLeida: notificacion.fechaLeida
            })
        } else{
            res.status(204).send({ error: "No se pudo marcar como leida la notificacion" });
        }
    }


}

const marcarComoLeidaSchema = z.object({
    leidas: z.string().transform((val) => val === "true").optional()
});
