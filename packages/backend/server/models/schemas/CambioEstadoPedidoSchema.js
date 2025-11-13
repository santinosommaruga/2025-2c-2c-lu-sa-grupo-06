import mongoose from 'mongoose';
import { CambioEstadoPedido } from '../entities/Pedido/cambioEstadoPedido.js';

const usuarioSnapshotSchema = new mongoose.Schema({
    _id: { type: mongoose.Schema.Types.ObjectId, required: true }, 
    nombre: { type: String, required: true },
    email: { type: String, required: true } // No tiene el unique true para que no falle al guardar snapshots con los mismos emails
}, { _id: false }); // Usamos _id: false para que no cree sub-IDs


export const cambioEstadoPedidoSchema = new mongoose.Schema({
    fecha : { type : Date },
    estado: { type: String, enum: ['PENDIENTE', 'CONFIRMADO', 'EN_PREPARACION', 'ENVIADO', 'ENTREGADO', 'CANCELADO'] },
    usuario: usuarioSnapshotSchema,
    motivo : { type: String, required: true }
});

cambioEstadoPedidoSchema.loadClass(CambioEstadoPedido)
