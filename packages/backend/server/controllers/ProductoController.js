import { z } from "zod";
import mongoose from 'mongoose';

export class ProductoController {

    constructor(ProductoService){
        this.ProductoService = ProductoService;
    }


    async crearProducto(req, res){
        try {
            const datos = req.body;
            const user = req.user; // viene de verificarToken

            console.log("--- DEBUG FOTOS ---");
            console.log("Body completo:", JSON.stringify(datos, null, 2));
            console.log("Fotos recibidas:", datos.fotos);

            const datosTransformados = {
                titulo: datos.titulo,
                descripcion: datos.descripcion,
                precio: Number(datos.precio),
                moneda: datos.moneda,
                stock: Number(datos.stock),
                categorias: datos.categorias, 
                fotos: datos.fotos || [] 
            };

            console.log("Datos recibidos en Controller:", datosTransformados);

            const resultBody = productoSchema.safeParse(datosTransformados);

            if(resultBody.error){
                console.error("ERROR DE VALIDACIÓN ZOD:", resultBody.error.issues);
                res.status(400).json({ error: resultBody.error.issues });
                return;
            }

            const productoCreado = await this.ProductoService.crearProducto(
                resultBody.data, 
                user,
                datosTransformados.fotos
            );

            if(productoCreado){
                res.status(201).json({
                    id: productoCreado.id,
                    vendedor: productoCreado.vendedor.id,
                    nombreVendedor: productoCreado.vendedor.nombre,
                    titulo: productoCreado.titulo,
                    precio: productoCreado.precio,
                    moneda: productoCreado.moneda,
                    stock: productoCreado.stock,
                    fotos: productoCreado.fotos
                });
            } else{
            return res.status(400).send({ error: "No se pudo crear el producto" });
            }

            } catch (error) {
            console.error("Error en crearProducto:", error);
            res.status(500).json({ error: error.message });
        }
    }

    async borrarProducto(req, res){
        const id = req.params.id;
        const user = req.user; // viene de verificarToken

            if (mongoose.Types.ObjectId.isValid(id)){
                await this.ProductoService.borrarProducto(id, user);
                return res.status(200).json({ message: "ok" })
            } else{
                return res.status(400).json({ error: error.message });
        }

    }

    async actualizarProducto(req, res){
        try {
            const datosCrudos = req.body; 
            const id = req.params.id;
            const user = req.user; 
            const nuevosArchivos = req.files;

            const datosTransformados = {
                ...datosCrudos,
                categorias: JSON.parse(datosCrudos.categorias || '[]'),
                fotosExistentes: JSON.parse(datosCrudos.fotosExistentes || '[]'),
                precio: Number(datosCrudos.precio),
                stock: Number(datosCrudos.stock),
                activo: datosCrudos.activo === 'true'
            };
        
            // Extraemos antes las fotos de que zod las borre
            const fotosExistentes = datosTransformados.fotosExistentes;
            const categorias = datosTransformados.categorias;

            if (datosTransformados.nombre) {
                datosTransformados.titulo = datosTransformados.nombre;
                delete datosTransformados.nombre;
            }

            const updateSchema = productoSchema.partial();
            const resultBody = updateSchema.safeParse(datosTransformados);
        
            if (resultBody.error) {
                console.error("ERROR DE VALIDACIÓN ZOD:", resultBody.error.issues);
                return res.status(400).json({ error: resultBody.error.issues });
            }

            const productoModificado = await this.ProductoService.actualizarProducto(
                resultBody.data, 
                id, 
                user, 
                nuevosArchivos,
                fotosExistentes,
                categorias 
            );

            if (productoModificado) {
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
            } else {
                return res.status(400).json({ error: "No se pudo actualizar el producto" });
            }
        
        } catch (error) {
            console.error("Error en actualizarProducto:", error);
            res.status(500).json({ error: error.message });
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
  titulo: z.string().min(1, "El título es obligatorio"),
  descripcion: z.string().optional(), 
  precio: z.number().positive("El precio debe ser positivo"),
  moneda: z.string(),
  stock: z.number().min(0),
  categorias: z.array(z.string()).optional(),
  fotos: z.array(z.string().url()).optional(), 
});
