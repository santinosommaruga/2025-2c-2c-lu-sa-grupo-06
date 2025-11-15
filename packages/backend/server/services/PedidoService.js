import { PedidoRepository } from "../models/repositories/PedidoRepository.js"
import { ProductoService } from "./ProductoService.js"
import { Pedido } from "../models/entities/Pedido/Pedido.js"
import { ItemPedido } from "../models/entities/Pedido/ItemPedido.js"
import { Producto } from "../models/entities/Producto/producto.js"
import { EstadoPedido, TipoUsuario } from "../models/entities/enum.js"
import { NotificacionService } from "./NotificacionService.js"
import { UsuarioService } from "./UsuarioService.js"
import { DireccionEntrega } from "../models/entities/Pedido/DireccionEntrega.js"

export class PedidoService{

    constructor(PedidoRepository,NotificacionService, UsuarioService, ProductoService){
        this.PedidoRepository = PedidoRepository;
        this.NotificacionService = NotificacionService; 
        this.UsuarioService = UsuarioService;
        this.ProductoService = ProductoService;
    }

    async crearPedido(nuevoPedidoJSON){
        const comprador = await this.UsuarioService.buscarPorId(nuevoPedidoJSON.comprador);

        if (!comprador || comprador.tipo !== TipoUsuario.Comprador) {
            throw new Error(`El comprador con id ${nuevoPedidoJSON.comprador} no existe o no es un comprador`);
        }
        
        const direccionEntrega = new DireccionEntrega(nuevoPedidoJSON.direccionEntrega.ubicacion, nuevoPedidoJSON.direccionEntrega.calle, nuevoPedidoJSON.direccionEntrega.codigoPostal, nuevoPedidoJSON.direccionEntrega.piso, nuevoPedidoJSON.direccionEntrega.departamento);
        
        const nuevoPedido = new Pedido(
            comprador,
            nuevoPedidoJSON.moneda,
            direccionEntrega
        )
        
        for (const item of nuevoPedidoJSON.items) {
            const producto = await this.ProductoService.buscarPorId(item.producto); //Buscar producto en BD por id

            if (!producto) {
                throw new Error(`El producto con id ${item.producto} no existe`);
            }

            const itemPedido = new ItemPedido(producto, item.cantidad);

            if (!nuevoPedido.validarStock(itemPedido)) {
                throw new Error(`El stock es insuficiente para el producto ${itemPedido.producto.titulo}`);
            }

            nuevoPedido.agregarItem(itemPedido);

           await this.ProductoService.reducirStock(producto.id, item.cantidad);

        } //verificar stock por item. Si no hay stock, tirar error. Si hay, agregar item.

        nuevoPedido.actualizarEstado(EstadoPedido.Pendiente, comprador, "Crear pedido");

        const pedidoGuardado = await this.PedidoRepository.guardar(nuevoPedido)

        // ENVIAR NOTIFICACION AL VENDEDOR

        this.NotificacionService.enviarNotificacion(pedidoGuardado)
                .catch(err => {
            console.error("Error al enviar notificación:", err);
            });
        return pedidoGuardado
    }


    async listarPedidos(page, limit, idUsuario, tipoUsuario){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);
        let filtroSegunUsuario = {}; 

        if (tipoUsuario === "COMPRADOR"){

            filtroSegunUsuario = { comprador: idUsuario }

        } else if(tipoUsuario === "VENDEDOR"){

            const productosVendedor = await this.ProductoService.buscarPorVendedor(idUsuario);
            const productosIds = productosVendedor.map(p => p.id); // como los productos están por referencia en la bd, tengo que hacer todo esto para buscar los ids de los productos que corresponden al vendedor y recién ahí le pido al repo de pedidos que matchee con los que tienen esos productos (por id)

            filtroSegunUsuario = { items: { $elemMatch: { producto: { $in: productosIds } } } };

        } else {

             throw new Error('Tipo de usuario no válido para esta acción');

        }
    
        const pedidos = await this.PedidoRepository.listarTodosPorPagina(numeroPagina, elementosXPagina, filtroSegunUsuario)

        const total = await this.PedidoRepository.contarTodos(filtroSegunUsuario);
        const totalPaginas = Math.ceil(total / elementosXPagina);

        return{
            pagina: numeroPagina,
            porPagina: elementosXPagina,
            total: total,
            totalPaginas: totalPaginas,
            data: pedidos,
        };
        
    }
 

    async cambiarEstadoPedido(id, nuevoEstado, motivo) {
        const pedido = await this.PedidoRepository.obtenerPorId(id);
        if (!pedido) {
            throw new Error(`El pedido con id ${id} no existe`);
        } 
        pedido.actualizarEstado(nuevoEstado, pedido.comprador, motivo);
        const pedidoActualizado = await this.PedidoRepository.actualizar(pedido.id, pedido);

        // ENVIAR NOTIFICACION SI EL ESTADO ES ENTREGADO O CANCELADO
        if(nuevoEstado === EstadoPedido.Entregado || nuevoEstado === EstadoPedido.Cancelado){
            this.NotificacionService.enviarNotificacion(pedidoActualizado)
                .catch(err => {
                        console.error("Error al enviar notificación:", err);
                        });
        }
        return pedidoActualizado;
    }

    async obtenerPedidoPorId(idPedido){
        const pedido = await this.PedidoRepository.obtenerPorId(idPedido);
        return pedido;
    }

}
