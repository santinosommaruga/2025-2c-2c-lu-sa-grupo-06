import mongoose from 'mongoose';
import { Notificacion } from '../entities/Notificacion/notificacion.js';

const notificacionSchema = new mongoose.Schema({
    usuarioDestino:{ type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true},
    mensaje:{ type: String, required: true},
    fechaAlta:{ type: Date},
    leida:{ type: Boolean},
    fechaLeida:{ type: Date}
})

notificacionSchema.loadClass(Notificacion)
export const NotificacionModel = mongoose.model('Notificacion', notificacionSchema);