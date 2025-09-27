import {PedidoRepository} from "../models/repositories/PedidoRepository.js"
import { Pedido } from "../models/entities/Pedido/pedido.js"
import { ItemPedido } from "../models/entities/Pedido/itemPedido.js"
import { Producto } from "../models/entities/Producto/producto.js"
import { NotificacionRepository } from "../models/repositories/NotificacionRepository.js"
import { FactoryNotificacion } from "../models/entities/Notificacion/factoryNotificacion.js"

export class PedidoService{

    constructor(PedidoRepository){
        this.PedidoRepository = PedidoRepository
    }

    async crearPedido(nuevoPedidoJSON){
        
        const nuevoPedido = new Pedido(
            nuevoPedidoJSON.comprador,
            nuevoPedidoJSON.moneda,
            nuevoPedidoJSON.direccionEntrega
        )
        
        for (const item of nuevoPedidoJSON.items) {
            const producto = new Producto(
                item.producto.vendedor,
                item.producto.titulo,
                item.producto.precio,
                item.producto.moneda,
                item.producto.stock
            );

            const itemPedido = new ItemPedido(producto, item.cantidad);



            if (!nuevoPedido.validarStock(itemPedido)) {
                throw new Error(`El stock es insuficiente para el producto ${itemPedido.producto.titulo}`);
            }

            nuevoPedido.agregarItem(itemPedido);

        } //verificar stock por item. Si no hay stock, tirar error. Si hay, agregar item.

        const pedidoGuardado = await this.PedidoRepository.crear(nuevoPedido)

        // ENVIAR NOTIFICACION AL VENDEDOR
        //const notificacion = FactoryNotificacion.crearSegunPedido(pedidoGuardado) //después habría que ver con tema de idiomas
        //await NotificacionRepository.save(notificacion)
        
        return pedidoGuardado
    }

    async cancelarPedido(pedidoJSON){
        const pedido = await this.PedidoRepository.obtenerPorId(pedidoJSON.id)
        if(!pedido){
            throw new Error(`El pedido con id ${pedidoJSON.id} no existe`)
        }

        pedido.actualizarEstado("cancelado", pedidoJSON.usuario, pedidoJSON.motivo)
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido)

        // ENVIAR NOTIFICACION AL VENDEDOR
        //const notificacion = FactoryNotificacion.crearSegunPedido(pedido) //después habría que ver con tema de idiomas
        //await NotificacionRepository.save(notificacion)

        return pedidoActualizado
    }
}


