import mongoose from 'mongoose';
import { CambioEstadoPedido } from '../entities/Pedido/cambioEstadoPedido.js';
import { usuarioSchema } from './UsuarioSchema.js';

export const cambioEstadoPedidoSchema = new mongoose.Schema({
    fecha : { type : Date },
    estado: { type: String, enum: ['PENDIENTE', 'CONFIRMADO', 'EN_PREPARACION', 'ENVIADO', 'ENTREGADO', 'CANCELADO'] },
    usuario: usuarioSchema,
    //idPedido: { type: mongoose.Schema.Types.ObjectId, ref: 'Pedido', required: true },
    motivo : { type: String, required: true }
});

cambioEstadoPedidoSchema.loadClass(CambioEstadoPedido)
