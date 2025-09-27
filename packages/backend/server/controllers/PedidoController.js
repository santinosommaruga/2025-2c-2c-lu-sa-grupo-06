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
        const pedido = req.body;
        const resultBody = pedidoSchema.safeParse(pedido);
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

}


const pedidoSchema = z.object({
  comprador: z.object({
    nombre: z.string(),
    tipo: z.enum(["COMPRADOR"])
  }),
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
      lon: z.number()
    })
  }),
  items: z.array(
    z.object({
      producto: z.object({
        vendedor: z.object({
          nombre: z.string(),
          tipo: z.enum(["VENDEDOR"])
        }),
        titulo: z.string(),
        precio: z.number(),
        moneda: z.string(),
        stock: z.number()
      }),
      cantidad: z.number()
    })
  )
});
