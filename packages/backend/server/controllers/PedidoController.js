import { z } from "zod";
import { estados } from "../models/entities/enum.js";



export class PedidoController {
    constructor(PedidoService){
        this.PedidoService = PedidoService;
    }

    async crearPedido(req, res){
      try {
        const nuevoPedido = req.body;
        const tipoUsuario = req.user.tipo;
        const resultBody = pedidoSchema.safeParse(nuevoPedido);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        if(tipoUsuario !== 'COMPRADOR'){
            return  res.status(403).json({ error: "Solo los usuarios de tipo COMPRADOR pueden crear pedidos" });
        }

        const pedidoCreado = await this.PedidoService.crearPedido(resultBody.data);

        if(pedidoCreado){
            return res.status(201).json({
                id: pedidoCreado.id,
                comprador: pedidoCreado.comprador.id,
                nombreComprador: pedidoCreado.comprador.nombre,
                items: pedidoCreado.items.map(item => ({
                    productoID: item.producto.id,
                    titulo: item.producto.titulo,
                    cantidad: item.cantidad,
                    precioUnitario: item.producto.precio,
                    monedaProducto: item.producto.moneda,
                    idItemPedido: item.id,
                })),
                monedaPedido: pedidoCreado.moneda,
                total: pedidoCreado.calcularTotal(),
            });
        } else {
            return res.status(400).send({ error: "No se pudo crear el pedido" }); 
        }

        } catch (error) {
             console.error("Error en PedidoController.crearPedido:", error);
            if (!res.headersSent) {
                return res.status(400).json({ error: error.message || "Error interno del servidor" });
            }
}
}

    async listarPedidos(req, res){
        const idUsuario = req.user.id;
        const tipoUsuario = req.user.tipo;
        const { page = 1, limit = 4} = req.query
        const pedidos = await this.PedidoService.listarPedidos(page, limit, idUsuario, tipoUsuario);


        if(pedidos){
            res.status(200).json({
                pagina: pedidos.pagina,
                porPagina: pedidos.porPagina,
                totalPaginas: pedidos.totalPaginas,
                totalPedidos: pedidos.total,
                
                pedidos: pedidos.data.map(pedido => ({
                    id: pedido.id,
                    comprador: pedido.comprador.id,
                    nombreComprador: pedido.comprador.nombre,
                    vendedor: pedido.obtenerVendedor().id,
                    vendedorNombre: pedido.obtenerVendedor().nombre,
                    items: pedido.items.map(item => ({
                        productoID: item.producto.id,
                        titulo: item.producto.titulo,
                        cantidad: item.cantidad,
                        precioUnitario: item.producto.precio,
                        monedaProducto: item.producto.moneda,
                        idItemPedido: item.id,
                    })),
                    monedaPedido: pedido.moneda,
                    estado: pedido.estado,
                    total: pedido.calcularTotal(),
                    fecha: pedido.fechaCreacion,
                }))
            });
        } else {
            return res.status(400).send({ error: "No se pudieron listar los pedidos" });
        }
    }

    async cambiarEstadoPedido(req, res) {
        const id = req.params.id;
        const estado = req.params.estado;
        const estadosValidos = ["PENDIENTE", "CONFIRMADO", "EN_PREPARACION", "ENVIADO", "ENTREGADO", "CANCELADO"];
        if (!estadosValidos.includes(estado)) {
            return res.status(400).json({ error: "Estado inválido" });
        }
        const motivo = req.body?.motivo || null;
        if (motivo) {
            const resultBody = motivoPedidoSchema.safeParse(req.body);
            if(resultBody.error){
                res.status(400).json({ error: resultBody.error.issues });
                return;
            }
        }
        const resultado = await this.PedidoService.cambiarEstadoPedido(id, estado, motivo);
        if (resultado) { 
            res.status(200).json({
                id: resultado.id,
                estado: resultado.estado
        });
        } else {
            res.status(404).json({ error: "Pedido no encontrado o no se puede modificar el estado" });
        }

    }

    async obtenerPedidoPorId(req, res){
        const idPedido = req.params.id;
        const pedido = await this.PedidoService.obtenerPedidoPorId(idPedido);

        if(pedido){
            res.status(200).json({
                id: pedido.id,
                comprador: pedido.comprador.id,
                nombreComprador: pedido.comprador.nombre,
                items: pedido.items.map(item => ({
                    productoID: item.producto.id,
                    titulo: item.producto.titulo,
                    cantidad: item.cantidad,
                    precioUnitario: item.producto.precio,
                    monedaProducto: item.producto.moneda,
                    idItemPedido: item.id,
                })),
                monedaPedido: pedido.moneda,
                estado: pedido.estado,
                total: pedido.calcularTotal(),
            })
        } else {
            res.status(404).json({ error: "Pedido no encontrado."});
        }
    }

}


const pedidoSchema = z.object({
    comprador: z.string().min(1),
    moneda: z.string(),
    direccionEntrega: z.object({
        calle: z.object({
            calle: z.string(),
            altura: z.number(),
        }),    
        ubicacion: z.object({
            pais: z.string(),
            provincia: z.string(),
            ciudad: z.string(),            
        }),
        codigoPostal: z.number(),
        piso: z.number().optional(),
        departamento: z.string().optional()
    }),
    items: z.array(
        z.object({
            producto: z.string(),
            cantidad: z.number()
        })
    )
});

const motivoPedidoSchema = z.object({
    motivo: z.string().min(2).max(100)
});