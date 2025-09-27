 import { Producto } from "../models/entities/Producto/Producto.js"; 
import { ProductoRepository } from "../models/repositories/ProductoRepository.js"


export class ProductoService {

    constructor(ProductoRepository){
        this.ProductoRepository = ProductoRepository
    }

    async crearProducto(nuevoProductoJSON){

        const nuevoProducto = new Producto(
            nuevoProductoJSON.vendedor,
            nuevoProductoJSON.titulo,
            nuevoProductoJSON.precio,
            nuevoProductoJSON.moneda,
            nuevoProductoJSON.stock

        )

        const productoGuardado = await this.ProductoRepository.crear(nuevoProducto)

        return productoGuardado
    }



    async buscarTodos(page, limit, filtros){
        const numeroPagina = Math.max(Number(page), 1);
        const elementosXPagina = Math.min(Math.max(Number(limit), 1), 100);

        const productos = await this.ProductoRepository.buscarPorPagina(numeroPagina, elementosXPagina, filtros);

        return jsonADevolver(productos, numeroPagina, elementosXPagina);

    }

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

    
    async jsonADevolver(productos, numeroPagina, elementosXPagina){
        
        const total = await this.ProductoRepository.contarTodos();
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