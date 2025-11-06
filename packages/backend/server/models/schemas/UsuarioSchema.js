import mongoose from 'mongoose';
import { Usuario } from '../entities/Usuario.js';

export const usuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String , required: true, unique: true },
    telefono: { type: String },
    password: { type: String, required: true },
    tipo: { type: String, enum: ['ADMIN', 'VENDEDOR', 'COMPRADOR'], required: true },
    fechaAlta: { type: Date, default: Date.now }
});

usuarioSchema.loadClass(Usuario)
export const UsuarioModel = mongoose.model('Usuario', usuarioSchema);

