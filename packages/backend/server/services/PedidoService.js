import { PedidoRepository } from "../models/repositories/PedidoRepository.js"
import { ProductoService } from "./ProductoService.js"
import { Pedido } from "../models/entities/Pedido/pedido.js"
import { ItemPedido } from "../models/entities/Pedido/ItemPedido.js"
import { Producto } from "../models/entities/Producto/producto.js"
import { EstadoPedido } from "../models/entities/enum.js"
import { NotificacionService } from "./NotificacionService.js"
import { UsuarioRepository } from "../models/repositories/UsuarioRepository.js"
import { ItemPedidoRepository } from "../models/repositories/ItemPedidoRepository.js"
import { DireccionEntrega } from "../models/entities/Pedido/DireccionEntrega.js"

export class PedidoService{

    constructor(PedidoRepository, ItemPedidoRepository, NotificacionService, UsuarioRepository, ProductoService){
        this.PedidoRepository = PedidoRepository;
        this.ItemPedidoRepository = ItemPedidoRepository;
        this.NotificacionService = NotificacionService; 
        this.UsuarioRepository = UsuarioRepository;
        this.ProductoService = ProductoService;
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
            const producto = await this.ProductoService.buscarPorId(item.producto); //Buscar producto en BD por id

            if (!producto) {
                throw new Error(`El producto con id ${item.idProducto} no existe`);
            }

            const itemPedido = new ItemPedido(producto, item.cantidad);

            if (!nuevoPedido.validarStock(itemPedido)) {
                throw new Error(`El stock es insuficiente para el producto ${itemPedido.producto.titulo}`);
            }

            const itemPedidoGuardado = await this.ItemPedidoRepository.guardar(itemPedido);

            nuevoPedido.agregarItem(itemPedido);

           this.ProductoService.reducirStock(producto.id, item.cantidad);

        } //verificar stock por item. Si no hay stock, tirar error. Si hay, agregar item.

        const pedidoGuardado = await this.PedidoRepository.guardar(nuevoPedido)

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoGuardado)
        
        return pedidoGuardado
    }

    async cancelarPedido(idPedido, motivo){
        const pedido = await this.PedidoRepository.obtenerPorId(idPedido)
        if(!pedido){
            throw new Error(`El pedido con id ${idPedido} no existe`)
        }

        pedido.actualizarEstado(EstadoPedido.Cancelado, pedido.usuario, motivo);
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido)

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoActualizado)

        return pedidoActualizado
    }

    async listarPedidos(page, limit, idUsuario){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const pedidos = await this.PedidoRepository.listarTodosPorPagina(numeroPagina, elementosXPagina, idUsuario)

        const total = await this.PedidoRepository.contarTodos(idUsuario);
        const totalPaginas = Math.ceil(total / elementosXPagina);

        return{
            pagina: numeroPagina,
            porPagina: elementosXPagina,
            total: total,
            totalPaginas: totalPaginas,
            data: pedidos,
        };
        
    }
 
    async enviarPedido(id) {
        const pedido = await this.PedidoRepository.obtenerPorId(id);
        if (!pedido) {
            throw new Error(`El pedido con id ${id} no existe`);
        }

        pedido.actualizarEstado(EstadoPedido.Enviado, pedido.usuario);
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido);

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoActualizado)

        return pedidoActualizado;
    }

}
