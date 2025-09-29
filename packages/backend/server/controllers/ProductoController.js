import { z } from "zod";

export class ProductoController {

    constructor(ProductoService){
        this.ProductoService = ProductoService;
    }

    async crearProducto(req, res){
        const nuevoProducto = req.body;
        const resultBody = productoSchema.safeParse(nuevoProducto);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        const productoCreado = await this.ProductoService.crearProducto(resultBody.data);

        if (productoCreado === null) {
            return res.status(400).send({ error: "No se pudo crear el producto" });
        }

        res.status(201).json(productoCreado);
    }

    async obtenerPorVendedor(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarTodos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }


    async obtenerMasCaros(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarMasCaros(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }

    async obtenerMasBaratos(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarMasBaratos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }
    

    async obtenerMasVendidos(req, res){
        const { page = 1, limit = 10 } = req.query;
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarMasVendidos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }

}


const productoSchema = z.object({
  vendedor: z.object({
    nombre: z.string(),
    tipo: z.enum(["VENDEDOR"])
  }),
  titulo: z.string(),
  precio: z.number().min(0),
  moneda: z.string(),
  stock: z.number().min(0)
});
