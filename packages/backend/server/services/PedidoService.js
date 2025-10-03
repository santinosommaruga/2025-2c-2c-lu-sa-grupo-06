import { PedidoRepository } from "../models/repositories/PedidoRepository.js"
import { ProductoRepository } from "../models/repositories/ProductoRepository.js"
import { Pedido } from "../models/entities/Pedido/Pedido.js"
import { ItemPedido } from "../models/entities/Pedido/ItemPedido.js"
import { Producto } from "../models/entities/Producto/Producto.js"
import { NotificacionRepository } from "../models/repositories/NotificacionRepository.js"
import { FactoryNotificacion } from "../models/entities/Notificacion/factoryNotificacion.js"
import { EstadoPedido } from "../models/entities/enum.js"
import { NotificacionService } from "./NotificacionService.js"
import { UsuarioRepository } from "../models/repositories/UsuarioRepository.js"
import { DireccionEntrega } from "../models/entities/Pedido/DireccionEntrega.js"

export class PedidoService{

    constructor(PedidoRepository, ProductoRepository, NotificacionService, UsuarioRepository){
        this.PedidoRepository = PedidoRepository;
        this.ProductoRepository = ProductoRepository;
        this.NotificacionService = NotificacionService; //duda
        this.UsuarioRepository = UsuarioRepository;
    }

    async crearPedido(nuevoPedidoJSON){
        const comprador = await this.UsuarioRepository.buscarPorId(nuevoPedidoJSON.comprador);

        if (!comprador || comprador.tipo !== "COMPRADOR") {
            throw new Error(`El comprador con id ${nuevoPedidoJSON.comprador} no existe o no es un comprador`);
        }

        const direccionEntrega = new DireccionEntrega(nuevoPedidoJSON.direccionEntrega.calle, nuevoPedidoJSON.direccionEntrega.altura, nuevoPedidoJSON.direccionEntrega.codigoPostal, nuevoPedidoJSON.direccionEntrega.ciudad, nuevoPedidoJSON.direccionEntrega.provincia, nuevoPedidoJSON.direccionEntrega.pais, nuevoPedidoJSON.direccionEntrega.coordenadas);
        
        const nuevoPedido = new Pedido(
            comprador,
            nuevoPedidoJSON.moneda,
            direccionEntrega
        )
        
        for (const item of nuevoPedidoJSON.items) {
            const producto = await this.ProductoRepository.obtenerPorId(item.producto); //Buscar producto en BD por id

            if (!producto) {
                throw new Error(`El producto con id ${item.idProducto} no existe`);
            }

            const itemPedido = new ItemPedido(producto, item.cantidad);

            if (!nuevoPedido.validarStock(itemPedido)) {
                throw new Error(`El stock es insuficiente para el producto ${itemPedido.producto.titulo}`);
            }

            nuevoPedido.agregarItem(itemPedido);

        } //verificar stock por item. Si no hay stock, tirar error. Si hay, agregar item.

        const pedidoGuardado = await this.PedidoRepository.guardar(nuevoPedido)

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoGuardado)
        
        return pedidoGuardado
    }

    async cancelarPedido(pedidoJSON){
        const pedido = await this.PedidoRepository.obtenerPorId(pedidoJSON.id)
        if(!pedido){
            throw new Error(`El pedido con id ${pedidoJSON.id} no existe`)
        }

        pedido.actualizarEstado(EstadoPedido.Cancelado, pedido.usuario, pedidoJSON.motivo)
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido)

        // ENVIAR NOTIFICACION AL VENDEDOR
        //const notificacion = FactoryNotificacion.crearSegunPedido(pedido) //después habría que ver con tema de idiomas
        //await NotificacionRepository.save(notificacion)

        this.NotificacionService.enviarNotificacion(pedidoActualizado)

        return pedidoActualizado
    }

    async listarPedidos(page, limit, idUsuario){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const pedidos = await this.PedidoRepository.listarTodosPorPagina(numeroPagina, elementosXPagina, idUsuario)
        return pedidos
    }
 
    async enviarPedido(id) {
        const pedido = await this.PedidoRepository.obtenerPorId(id);
        if (!pedido) {
            throw new Error(`El pedido con id ${id} no existe`);
        }

        pedido.actualizarEstado(EstadoPedido.Enviado, pedido.usuario);
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido);

        // ENVIAR NOTIFICACION AL VENDEDOR
        //const notificacion = FactoryNotificacion.crearSegunPedido(pedido) //después habría que ver con tema de idiomas
        //await NotificacionRepository.save(notificacion)

        this.NotificacionService.enviarNotificacion(pedidoActualizado)

        return pedidoActualizado;
    }

}
