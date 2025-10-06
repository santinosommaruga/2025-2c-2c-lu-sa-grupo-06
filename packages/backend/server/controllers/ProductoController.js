import { z } from "zod";
import mongoose from 'mongoose';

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

    async borrarProducto(req, res){
        const id = req.params.id;

            if (mongoose.Types.ObjectId.isValid(id)){
                await this.ProductoService.borrarProducto(id);
                return res.status(200).json({ message: "ok" })
            } else{
                return res.status(400).json({ error: error.message });
        }

    }

    async actualizarProducto(req, res){
        const nuevoProducto = req.body;
        const id = req.params.id;
        const resultBody = productoSchema.safeParse(nuevoProducto);
        if(resultBody.error){
            res.status(400).json({ error: resultBody.error.issues });
            return;
        }

        const productoModificado = await this.ProductoService.actualizarProducto(nuevoProducto, id)

        if(!productoModificado){
            return res.status(400).json({ error: error.message }); 
        }
        return res.status(202).json(productoModificado)
    }

    /*
    async obtenerPorVendedor(req, res){
        const { page = 1, limit = 10 } = req.query; 
        const filtros = req.query;
        
        const productosPaginados = await this.ProductoService.buscarTodos(page, limit, filtros);

        if (productosPaginados === null) {
            return res.status(204).send();
        }

        res.status(200).json(productosPaginados);
    }
    */

    async buscarProductos(req, res) {
        try {
            const { titulo, categoria, descripcion, vendedor, min_price, max_price, orden, page = 1, limit = 10 } = req.query;
            
            //FILTROS

            const filtros = {titulo, categoria, descripcion, vendedor, min_price, max_price};
            const ordenamiento = {orden};
            
            // //Filtro por titulo
            // if (titulo) {
            //     filtros.titulo = { 
            //         $regex: titulo, 
            //         $options: 'i'       //con el $options: 'i' no distingue entre mayucular y minusculas 
            //     };
            // }
            
            // //Filtro por categoría
            // if (categoria) {
            //     if (mongoose.Types.ObjectId.isValid(categoria)) {
            //         filtros.categorias = { 
            //             $in: [new mongoose.Types.ObjectId(categoria)] 
            //         };
            //     } else {
            //         return res.status(400).json({ 
            //             error: 'ID de categoria no válido' 
            //         });
            //     }
            // }
            
            // //Filtro por descripción
            // if (descripcion) {
            //     filtros.descripcion = {
            //         $regex: descripcion,
            //         $options: 'i'
            //     };
            // }

            // if (min_price !== undefined || max_price !== undefined) {
            //     filtros.precio = {};

            //     if (min_price !== undefined) {
            //         filtros.precio.$gte = Number(min_price);
            //     }

            //     if (max_price !== undefined) {
            //         filtros.precio.$lte = Number(max_price);
            //     }
                
            // }

            // //Filtro por vendedor
            // if (vendedor) {
            //     if (mongoose.Types.ObjectId.isValid(vendedor)) {
            //         filtros.vendedor = new mongoose.Types.ObjectId(vendedor);
            //     } else {
            //         return res.status(400).json({ 
            //             error: 'ID de vendedor no válido' 
            //         });
            //     }
            // }
            
            // //ORDEN
            // const ordenamiento = {};

            // if (orden === 'precio_asc') {
            //     ordenamiento.precio = 1;           //Precio ascendente
            // } else if (orden === 'precio_desc') {
            //     ordenamiento.precio = -1;          //Precio descendente
            // } else if (orden === 'ventas_desc') {
            //     ordenamiento.cantidadVentas = -1;  //Ventas descendente
            // }
            

            const productos = await this.ProductoService.buscarTodos(page, limit, filtros, orden);

            if (productos === null) {
                return res.status(204).send();
            }

            res.status(200).json(productos);
            
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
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
    */

}


const productoSchema = z.object({
  vendedor: z.string(),
  titulo: z.string(),
  precio: z.number().min(0),
  moneda: z.string(),
  stock: z.number().min(0)
});
