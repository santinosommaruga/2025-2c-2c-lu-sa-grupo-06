import mongoose from 'mongoose';
import { CambioEstadoPedido } from '../entities/Pedido/cambioEstadoPedido.js';

export const cambioEstadoPedidoSchema = new mongoose.Schema({
    fecha : { type : Date },
    estado: { type: String, enum: ['Pendiente', 'Confirmado', 'En_Preparacion', 'Enviado', 'Entregado', 'Cancelado'] },
    motivo : { type: String, required: true }
});

cambioEstadoPedidoSchema.loadClass(CambioEstadoPedido)
export const CambioEstadoPedidoModel = mongoose.model('CambioEstadoPedido', cambioEstadoPedidoSchema);
