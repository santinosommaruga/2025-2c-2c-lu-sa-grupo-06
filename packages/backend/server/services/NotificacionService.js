import { Notificacion } from "../models/entities/Notificacion/notificacion.js";
import { FactoryNotificacion } from "../models/entities/Notificacion/factoryNotificacion.js";
import { NotificacionRepository } from "../models/repositories/NotificacionRepository.js";

export class NotificacionService {
    constructor(NotificacionRepository, FactoryNotificacion) {
        this.NotificacionRepository = NotificacionRepository;
        this.FactoryNotificacion = FactoryNotificacion;
    }

    async enviarNotificacion(pedido) {
       /* const notificacion = new Notificacion({
            usuarioDestino,
            mensaje
        });*/

        const notificacion = this.FactoryNotificacion.crearSegunPedido(pedido)


       await this.notificacionRepository.save(notificacion);

    }

    async obtenerNotificacionesLeidasDeUsuario(usuario, leidas){
       const notificaciones = await this.NotificacionRepository.filtrarNotificacionesLeidas(usuario, leidas)
       return notificaciones
        
    }

    async marcarComoLeida(idNotificacion){
        const notificacion = await this.NotificacionRepository.obtenerPorId(idNotificacion)
        notificacion.marcarComoLeida()
        this.NotificacionRepository.actualizar(notificacion)

    }
}
