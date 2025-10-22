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

        if(productoCreado){
            res.status(201).json({
                id: productoCreado.id,
                vendedor: productoCreado.vendedor.id,
                nombreVendedor: productoCreado.vendedor.nombre,
                titulo: productoCreado.titulo,
                precio: productoCreado.precio,
                moneda: productoCreado.moneda,
                stock: productoCreado.stock
            });
        } else{
            return res.status(400).send({ error: "No se pudo crear el producto" });
        }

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

        if(productoModificado){
            res.status(202).json({
                id: productoModificado.id,
                vendedor: productoModificado.vendedor.id,
                nombreVendedor: productoModificado.vendedor.nombre,
                titulo: productoModificado.titulo,
                descripcion: productoModificado.descripcion,
                categorias: productoModificado.categorias,
                precio: productoModificado.precio,
                moneda: productoModificado.moneda,
                stock: productoModificado.stock,
                fotos: productoModificado.fotos,
                activo: productoModificado.activo
            });
        } else{
            return res.status(400).json({ error: "No se pudo actualizar el producto" });
        }

    }

    async buscarProductos(req, res) {
        try {
            let { titulo, categoria, descripcion, vendedor, min_price, max_price, orden, pagina, limit = 10 } = req.query;
            
            //FILTROS
            if(pagina == null){
                pagina = 1;
            }

            const filtros = {titulo, categoria, descripcion, vendedor, min_price, max_price};
            //const ordenamiento = {orden};

            const productos = await this.ProductoService.buscarTodos(pagina, limit, filtros, orden);

            if(productos){
                res.status(200).json({
                    pagina: productos.pagina,
                    porPagina: productos.perPage,
                    total: productos.total,
                    totalPaginas: productos.totalPaginas,
                    data: productos.data.map(producto => ({
                        id: producto.id,
                        vendedor: producto.vendedor.id,
                        nombreVendedor: producto.vendedor.nombre,
                        titulo: producto.titulo,
                        descripcion: producto.descripcion,
                        categorias: producto.categorias,
                        precio: producto.precio,
                        moneda: producto.moneda,
                        stock: producto.stock,
                        fotos: producto.fotos,
                        activo: producto.activo
                    }))});
            }else{
                return res.status(204).send();
            }
            
        } catch (error) {
            res.status(400).json({ error: error.message + "hola producto controller" });
        }
    }
    
    async buscarProductoPorId(req, res){
        try {
            const id = req.params.id;
            const producto = await this.ProductoService.buscarPorId(id);
            if(producto){
                res.status(200).json({
                    id: producto.id,
                    vendedor: producto.vendedor.id,
                    nombreVendedor: producto.vendedor.nombre,
                    titulo: producto.titulo,
                    descripcion: producto.descripcion,
                    categorias: producto.categorias,
                    precio: producto.precio,
                    moneda: producto.moneda,
                    stock: producto.stock,
                    fotos: producto.fotos,
                    activo: producto.activo
                });
            } else {
                res.status(404).json({ error: "Producto no encontrado" });
            }
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    }

}


const productoSchema = z.object({
  vendedor: z.string(),
  titulo: z.string(),
  precio: z.number().min(0),
  moneda: z.string(),
  stock: z.number().min(0)
});
