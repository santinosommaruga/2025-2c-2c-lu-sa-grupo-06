import mongoose from 'mongoose';
import { Usuario } from '../entities/Usuario.js';

const UsuarioSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    telefono: { type: String },
    tipo: { type: String, enum: ['VENDEDOR', 'COMPRADOR'], required: true },
    fechaAlta: { type: Date, default: Date.now }
});

UsuarioSchema.loadClass(Usuario)
export const UsuarioModel = mongoose.model('Usuario', UsuarioSchema);

