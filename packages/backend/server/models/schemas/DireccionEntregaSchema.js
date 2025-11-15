import mongoose from 'mongoose';
import { DireccionEntrega } from '../entities/Pedido/DireccionEntrega.js';

export const direccionEntregaSchema = new mongoose.Schema({
    calle: {
        calle: { type: String, required: true },
        altura: { type: Number, required: true }
    },
    ubicacion:{
        pais: { type: String, required: true },
        provincia: { type: String, required: true },
        ciudad: { type: String, required: true }
    },
    codigoPostal: { type: Number, required: true },
    piso: { type: Number },
    departamento: { type: String },
    
});

direccionEntregaSchema.loadClass(DireccionEntrega)