import { Producto } from "../models/entities/Producto/producto.js"; 
import { ProductoRepository } from "../models/repositories/ProductoRepository.js"
import { UsuarioService } from "./UsuarioService.js"


export class ProductoService {

    constructor(ProductoRepository, UsuarioService){
        this.ProductoRepository = ProductoRepository
        this.UsuarioService = UsuarioService
    }

    async crearProducto(nuevoProductoJSON){
        const vendedor = await this.UsuarioService.buscarPorId(nuevoProductoJSON.vendedor);

        if (!vendedor || vendedor.tipo !== "VENDEDOR") {
            throw new Error(`El vendedor con id ${nuevoProductoJSON.vendedor} no existe o no es un vendedor`);
        }

        const nuevoProducto = new Producto(
            vendedor,
            nuevoProductoJSON.titulo,
            nuevoProductoJSON.precio,
            nuevoProductoJSON.moneda,
            nuevoProductoJSON.stock
        )

        const productoGuardado = await this.ProductoRepository.guardar(nuevoProducto)

        return productoGuardado
    }

    async borrarProducto(id, user){
        const producto = await this.ProductoRepository.buscarPorId(id);

        const esAdmin = user.rol === 'ADMIN';
        const esElDueño = producto.vendedor.toString() === user.id;

        if (!esAdmin && !esElDueño) {
            const error = new Error('No tienes permisos para realizar esta acción');
            error.statusCode = 403; // 403 Forbidden
            throw error;
        }

        if(!producto){
            throw new Error (`No existe un producto con id: ${id}`)
        } else{
            this.ProductoRepository.eliminar(id);
        }   
    }

    async actualizarProducto(datosBody, id, user, nuevosArchivos, fotosExistentes, categorias){ 
        //TODO: Agregar logica que sea que no se puede modificar la cantidad de ventas
        const producto = await this.ProductoRepository.buscarPorId(id);

        const esAdmin = user.rol === 'ADMIN';
        const esElDueño = producto.vendedor._id.toString() === user.id;

        if (!esAdmin && !esElDueño) {
            const error = new Error('No tienes permisos para realizar esta acción');
            error.statusCode = 403;
            throw error;
        }


        // Convierte los archivos subidos a las URLs públicas 
        const nuevasFotosURLs = [];
        if (nuevosArchivos && nuevosArchivos.length > 0) {
            nuevosArchivos.forEach(file => {
                // 'file.filename' es el nombre que le dio multer (ej: '12345-remera.jpg')
                // Construye la URL pública que coincide con tu servidor de medios
                const url = `http://localhost:8000/media/${file.filename}`;
                nuevasFotosURLs.push(url);
            });
        }
        
        // El array final de URLs para la base de datos
        const fotosFinales = [...(fotosExistentes || []), ...nuevasFotosURLs];


        const datosParaActualizar = {
            ...datosBody, // Datos validados por zod
            fotos: fotosFinales,
            categorias: categorias 
        };

        if(!producto){
            throw new Error (`No existe un producto con id: ${id}`)
        } else{
            const productoModificado = this.ProductoRepository.actualizar(datosParaActualizar, id);
            return productoModificado
        } 
    }

    async buscarPorId(idProducto){
        return await this.ProductoRepository.buscarPorId(idProducto);
    }

    async buscarTodos(page, limit, filtros = {}, orden){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarPorPagina(numeroPagina, elementosXPagina, filtros, orden);

        return this.jsonADevolver(productos, numeroPagina, elementosXPagina, filtros);
    }

    async reducirStock(idProducto, cantidad){
        const producto = await this.ProductoRepository.buscarPorId(idProducto);
        producto.reducirStock(cantidad);
        this.ProductoRepository.actualizar(producto, idProducto);
    }

    async jsonADevolver(productos, numeroPagina, elementosXPagina, filtros){
        
        const total = await this.ProductoRepository.contarTodos(filtros);
        const totalPaginas = Math.ceil(total / elementosXPagina);

        return {
            pagina: numeroPagina,
            perPage: elementosXPagina,
            total: total,
            totalPaginas: totalPaginas,
            data: productos,
        };
    }
    
    

}