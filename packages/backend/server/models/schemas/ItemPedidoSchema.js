import mongoose from 'mongoose';
import { ItemPedido } from '../entities/Pedido/ItemPedido.js';

export const itemPedidoSchema = new mongoose.Schema({
    producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto', required: true },
    cantidad: { type: Number, min: 1, required: true },
    precioUnitario: { type: Number, min: 0 }
});

itemPedidoSchema.loadClass(ItemPedido)
export const ItemPedidoModel = mongoose.model('ItemPedido', itemPedidoSchema);