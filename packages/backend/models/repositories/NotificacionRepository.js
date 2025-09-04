export class NotificacionRepository {
    constructor() {
        this.notificaciones = []; // Simulando una base de datos en memoria
    }

    save(notificacion) {
        this.notificaciones.push(notificacion);
    }

    obtenerPorId(id) {
        return this.notificaciones.find(n => n.id === id);
    }

    obtenerTodos() {
        return this.notificaciones;
    }

    eliminar(id) {
        this.notificaciones = this.notificaciones.filter(n => n.id !== id);
    }
}