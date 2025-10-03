import mongoose from 'mongoose';
import { Usuario } from '../entities/Usuario.js';

export const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String },
    telefono: { type: String },
    tipo: { type: String, enum: ['ADMIN', 'VENDEDOR', 'COMPRADOR'], required: true },
    fechaAlta: { type: Date, default: Date.now }
});


//usuarioSchema.index(
//  { email: 1 },
//  { unique: true, partialFilterExpression: { email: { $exists: true } } }
//);

usuarioSchema.loadClass(Usuario)
export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);

