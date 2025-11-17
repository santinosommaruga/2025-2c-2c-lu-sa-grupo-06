
export class NotificacionService {
    constructor(NotificacionRepository, FactoryNotificacion) {
        this.NotificacionRepository = NotificacionRepository;
        this.FactoryNotificacion = FactoryNotificacion;
    }

    async enviarNotificacion(pedido) {
        const resultadoFactory = this.FactoryNotificacion.crearSegunPedido(pedido);

        const notificaciones = Array.isArray(resultadoFactory) 
            ? resultadoFactory 
            : [resultadoFactory];
    
        for (const notif of notificaciones) {
            if (notif) {
            await this.NotificacionRepository.save(notif);
        }
    }

    }

    async obtenerNotificacionesDeUsuario(idUsuario, leidas){
        if(leidas!= null){
            const notificaciones = await this.NotificacionRepository.filtrarNotificacionesLeidas(idUsuario, leidas)
            return notificaciones  
        } else{
            const notificaciones = await this.NotificacionRepository.obtenerPorUsuarioID(idUsuario);
            return notificaciones
        } 
    }

    async marcarComoLeida(idNotificacion){
        const notificacion = await this.NotificacionRepository.obtenerPorId(idNotificacion)
        notificacion.marcarComoLeida()
        this.NotificacionRepository.actualizar(idNotificacion, notificacion)
        return notificacion
    }
}
