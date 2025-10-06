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
        const idPedido = req.params.id;
        const motivo = req.body.motivo;
        const resultBody = motivoPedidoSchema.safeParse(req.body);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        const pedidoCancelado = await this.PedidoService.cancelarPedido(idPedido, motivo);

        if (pedidoCancelado === null) {
            return res.status(400).send({ error: "No se pudo cancelar el pedido" });
        }

        res.status(200).json(pedidoCancelado);
    
    }

    async listarPedidos(req, res){
        const idUsuario = req.params.idUsuario;
        const { page = 1, limit = 10} = req.query
        const pedidos = await this.PedidoService.listarPedidos(page, limit, idUsuario);
        if (pedidos === null) {
            return res.status(204).send({ error: "Ese usuario no tiene pedidos realizados" });
        }
        res.status(200).json(pedidos);

    }

    async enviarPedido(req, res) {
        const id = req.params.id;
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
    piso: z.string().optional(),
    departamento: z.string().optional(),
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

const motivoPedidoSchema = z.object({
    motivo: z.string().min(2).max(100)
});