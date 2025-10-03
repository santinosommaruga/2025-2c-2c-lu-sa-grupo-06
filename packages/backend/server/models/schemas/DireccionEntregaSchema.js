import mongoose from 'mongoose';
import { DireccionEntrega } from '../entities/Pedido/DireccionEntrega.js';

export const direccionEntregaSchema = new mongoose.Schema({
    calle: { type: String, required: true },
    altura: { type: String, required: true },
    codigoPostal: { type: String, required: true },
    ciudad: { type: String, required: true },
    provincia: { type: String, required: true },
    pais: { type: String, required: true },
    coordenadas: {
        lat: { type: String, required: true },
        long: { type: String, required: true }
    }
});

direccionEntregaSchema.loadClass(DireccionEntrega)
export const DireccionEntregaModel = mongoose.model('DireccionEntrega', direccionEntregaSchema);