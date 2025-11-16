import mongoose from 'mongoose';
import { Pedido } from '../entities/Pedido/pedido.js'
import { direccionEntregaSchema } from './DireccionEntregaSchema.js';
import { itemPedidoSchema } from './ItemPedidoSchema.js';
import { cambioEstadoPedidoSchema} from './CambioEstadoPedidoSchema.js';

const pedidoSchema = new mongoose.Schema({
    comprador: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario', required: true },
    items: [itemPedidoSchema], //Lista de ItemPedido, Embebido. Siempre que consulte un pedido voy a querer saber sus items
    moneda: { type: String, enum: ['PESO_ARG', 'DOLAR_USA', 'REAL'], required: true },
    direccionEntrega: direccionEntregaSchema, //Embebido
    estado: { type: String, enum: ['PENDIENTE', 'CONFIRMADO', 'EN_PREPARACION', 'ENVIADO', 'ENTREGADO', 'CANCELADO'] },
    fechaCreacion: { type: Date, default: Date.now },
    historialEstados : [ cambioEstadoPedidoSchema ] //Embebido, ENTIDAD DEPENDIENTE DE PEDIDO ( NO TIENE SENTIDO QUE EXISTA SIN PEDIDO)
})

pedidoSchema.loadClass(Pedido)
export const PedidoModel = mongoose.model('Pedido', pedidoSchema);