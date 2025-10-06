import { Producto } from "../models/entities/Producto/producto.js"; 
import { ProductoRepository } from "../models/repositories/ProductoRepository.js"
import { UsuarioRepository } from "../models/repositories/UsuarioRepository.js"


export class ProductoService {

    constructor(ProductoRepository, UsuarioRepository){
        this.ProductoRepository = ProductoRepository
        this.UsuarioRepository = UsuarioRepository
    }

    async crearProducto(nuevoProductoJSON){
        const vendedor = await this.UsuarioRepository.buscarPorId(nuevoProductoJSON.vendedor);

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

    async borrarProducto(id){
        const producto = await this.ProductoRepository.buscarPorId(id);

        if(!producto){
            throw new Error (`No existe un producto con id: ${id}`)
        } else{
            ProductoRepository.eliminar(id);
        }   
    }

    async actualizarProducto(productoModificadoJSON){
        const producto = await this.ProductoRepository.buscarPorId(productoModificadoJSON.id);

        if(!producto){
            throw new Error (`No existe un producto con id: ${productoModificadoJSON.id}`)
        } else{
            ProductoRepository.actualizar(productoModificadoJSON);
        } 
    }

    async buscarPorId(idProducto){
        return await this.ProductoRepository.buscarPorId(idProducto);
    }

    async buscarTodos(page, limit, filtros = {}, ordenamiento){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarPorPagina(numeroPagina, elementosXPagina, filtros, ordenamiento);

        return this.jsonADevolver(productos, numeroPagina, elementosXPagina, filtros);
    }

    async reducirStock(idProducto, cantidad){
        const producto = await this.ProductoRepository.buscarPorId(idProducto);
        const productoModificado = producto.reducirStock(cantidad);
        this.ProductoRepository.update(producto.id, productoModificado);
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
    

    /*
    async buscarMasCaros(page, limit, filtros){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarMasCarosPorPagina(numeroPagina, elementosXPagina, filtros);

        return jsonADevolver(productos, numeroPagina, elementosXPagina);

    }

    async buscarMasBaratos(page, limit, filtros){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarMasBaratosPorPagina(numeroPagina, elementosXPagina, filtros);

        return jsonADevolver(productos, numeroPagina, elementosXPagina);

    }
    
    async buscarMasVendidos(page, limit, filtros){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarMasVendidosPorPagina(numeroPagina, elementosXPagina, filtros);

        return jsonADevolver(productos, numeroPagina, elementosXPagina);

    }
    */
    

}