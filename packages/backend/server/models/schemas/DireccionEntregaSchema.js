import mongoose from 'mongoose';
import { DireccionEntrega } from '../entities/Pedido/DireccionEntrega.js';

export const direccionEntregaSchema = new mongoose.Schema({
    calle: { type: String, required: true },
    altura: { type: Number, required: true },
    piso: { type: String },
    departamento: { type: String },
    codigoPostal: { type: Number, required: true },
    ciudad: { type: String, required: true },
    provincia: { type: String, required: true },
    pais: { type: String, required: true },
    coordenadas: {
        lat: { type: Number, required: true },
        long: { type: Number, required: true }
    }
});

direccionEntregaSchema.loadClass(DireccionEntrega)