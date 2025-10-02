export class NotificacionRepository {
    constructor() {
        this.notificaciones = []; // Simulando una base de datos en memoria
        this.nextId = 1;
    }

    save(notificacion) {
        notificacion.id = this.nextId++;
        this.notificaciones.push(notificacion);
    }

    async actualizar(id, notificacionModificada){
        const indice = this.notificaciones.findIndex(n => n.id === id);
        if(indice === -1){
            return null
        }
        const notificacionModificadaConId = {
            ...this.notificaciones[indice],
            ...notificacionModificada
        }
        this.notificaciones[indice] = notificacionModificadaConId;
        return notificacionModificadaConId;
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

    obtenerPorUsuarioID(idUsuario){
        return this.notificaciones.filter(n=> n.usuarioDestino.id === idUsuario)
    }

    filtrarNotificacionesLeidas(idUsuario, leidas){

        const todas = this.obtenerPorUsuarioID(idUsuario)
        if (leidas === true){ 
            return todas.filter(n=> n.leida === true);
        } else{
          return todas.filter(n=> n.leida === false);  
        }
        
    /*    app.get("/api/v1/alojamientos", (req, res) => {
    const max_price = req.query.max_price

    if (!max_price) {
        res.json(alojamientosADTOs(alojamientos))
        return
    }

    res.json(alojamientosADTOs(precioMenorQue(alojamientos, max_price)))
}) */



    }

    /*  filtrarNoLeidas(idUsuario){
        this.obtenerPorUsuario(idUsuario)
        const NoLeidas = todas.filter(n=> n.leida === false)
        
        return NoLeidas;
    }
        */
}