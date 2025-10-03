import { Notificacion } from "../entities/Notificacion/notificacion.js"
import { NotificacionModel } from "../schemas/NotificacionSchema.js"

export class NotificacionRepository {
    constructor() {
       this.model = NotificacionModel
    }

    async save(notificacion) {
        const nuevaNotificacion = new this.model(notificacion);
        await nuevaNotificacion.save();
        return await nuevaNotificacion.populate('usuarioDestino');
    }

    async actualizar(id, notificacionModificada){
         return await this.model.findByIdAndUpdate(id, notificacionModificada, { new: true })
         .populate('usuarioDestino')
    }

    async obtenerPorId(id) {
        return await this.model.findById(id).populate('usuarioDestino');
    }

    async obtenerTodos() {
        return await this.model.find().populate('usuarioDestino');
    }

    async eliminar(id) {
        return await this.model.findByIdAndDelete(id).populate('usuarioDestino');
    }
    

    async obtenerPorUsuarioID(idUsuario){
        return await this.model.find({ usuarioDestino: idUsuario }).populate('usuarioDestino')
    }

    filtrarNotificacionesLeidas(idUsuario, leidas){

        const todas = this.obtenerPorUsuarioID(idUsuario)
        if (leidas === true){ 
            return todas.filter(n=> n.leida === true);
        } else{
          return todas.filter(n=> n.leida === false);  
        } //esto no sé bien cómo quedaría 🙃
        
    }

    /*  filtrarNoLeidas(idUsuario){
        this.obtenerPorUsuario(idUsuario)
        const NoLeidas = todas.filter(n=> n.leida === false)
        
        return NoLeidas;
    }
        */
}