import { z } from "zod";



export class PedidoController {
    constructor(PedidoService){
        this.PedidoService = PedidoService;
    }

    async crearPedido(req, res){
        const nuevoPedido = req.body;
        const resultBody = pedidoSchema.safeParse(nuevoPedido);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        const pedidoCreado = await this.PedidoService.crearPedido(resultBody.data);

        if (pedidoCreado === null) {
            return res.status(400).send({ error: "No se pudo crear el pedido" }); 
        }

        res.status(201).json(pedidoCreado);
    }

    async cancelarPedido(req, res){
        const idPedido = req.body;
        const resultBody = idPedidoSchema.safeParse(idPedido);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        const pedidoCancelado = await this.PedidoService.cancelarPedido(resultBody.data);

        if (pedidoCancelado === null) {
            return res.status(400).send({ error: "No se pudo cancelar el pedido" });
        }

        res.status(200).json(pedidoCancelado);
    
    }

    async listarPedidos(req, res){
        const idUsuario = req.params
        const { page = 1, limit = 10} = req.query
        const pedidos = await this.PedidoService.listarPedidos(page, limit, idUsuario);
        res.status(200).json(pedidos);
    }
/*
 async obtenerMasCaros(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarMasCaros(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }
*/
    async enviarPedido(req, res) {
        const id = parseInt(req.params.id, 10);
        const resultado = await this.PedidoService.enviarPedido(id);
        if (resultado) {
            res.status(200).json(resultado);
        } else {
            res.status(404).json({ error: "Pedido no encontrado" });
        }
    }

}


const pedidoSchema = z.object({
    comprador: z.string().min(1),
    moneda: z.string(),
    direccionEntrega: z.object({
    calle: z.string(),
    altura: z.number(),
    codigoPostal: z.number(),
    ciudad: z.string(),
    provincia: z.string(),
    pais: z.string(),
    coordenadas: z.object({
      lat: z.number(),
      long: z.number()
    })
  }),
  items: z.array(
    z.object({
        producto: z.string(),
        cantidad: z.number()
      })
  )
});

const idPedidoSchema = z.object({
    id: z.number().min(1),
    motivo: z.string().min(2).max(100)
});