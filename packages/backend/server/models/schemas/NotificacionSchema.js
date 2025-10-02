import mongoose from 'mongoose';
import { Notificacion } from '../entities/Notificacion/notificacion';

const NotificacionSchema = new mongoose.Schema({
    usuarioDestino:{required: true},
    mensaje:{type: String, required: true},
    fechaAlta:{type: Date},
    leida:{type: Boolean},
    fechaLeida:{type: Date}
})

NotificacionSchema.loadClass(Notificacion)
export const NotificacionModel = mongoose.model('Notificacion',NotificacionSchema);