import { NotificacionRepository } from "..models/repositories/NotificacionRepository.js";
import { Notificacion } from "..models/entities/Notificacion.js";

export class NotificacionService {
    constructor() {
        this.notificacionRepository = new NotificacionRepository();
    }

    enviarNotificacion(usuarioDestino, mensaje) {
        const notificacion = new Notificacion({
            usuarioDestino,
            mensaje
        });

        this.notificacionRepository.save(notificacion);

    }
}
