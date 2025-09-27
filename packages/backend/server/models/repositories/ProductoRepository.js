import { Producto } from "../entities/Producto/Producto.js";

export class ProductoRepository{
    
    constructor(){
        this.productos = [];
        this.nextId = 1;
    }

    async crear(producto){
        producto.id = this.nextId++;
        this.productos.push(producto)
        return producto
    }
    
    async buscarPorId(id){
        return this.productos.filter( (p) => p.id === id)[0]
    }

    async buscarTodos(filtros){
        return this.productos //ver lo de los filtros
    }

    async eliminar(id){
        const indice = this.productos.findIndex(prod => prod.id === id)
        if(indice === -1) return null
        const producto = this.productos[indice]
        this.productos.splice(indice, 1)
        return producto
    }

    async actualizar(id, productoModificado){
        const indice = this.productos.findIndex(p => p.id === id);
        if(indice === -1) return null
        const productoActualizado = {
            ...this.productos[indice],
            ...productoModificado
        }
        this.productos[indice] = productoActualizado
        return productoActualizado
    }

    async buscarPorPagina(numeroPagina, elementosXPagina, filtros){
        const offset = (numeroPagina - 1) * elementosXPagina;
        const productos = await this.buscarTodos(filtros);
        return productos.slice(offset, offset + elementosXPagina);
    }

    async buscarMasCarosPorPagina(numeroPagina, elementosXPagina, filtros){
        const productos = this.buscarTodos()
        const productosOrdenados = productos.sort((a, b) => b.precio - a.precio);

        const offset = (numeroPagina - 1) * elementosXPagina;
        return productosOrdenados.slice(offset, offset + elementosXPagina);
    }
    
    async buscarMasBaratosPorPagina(numeroPagina, elementosXPagina, filtros){
        const productos = this.buscarTodos()
        const productosOrdenados = productos.sort((a, b) => a.precio - b.precio);

        const offset = (numeroPagina - 1) * elementosXPagina;
        return productosOrdenados.slice(offset, offset + elementosXPagina);
    }
    
    async buscarMasVendidosPorPagina(numeroPagina, elementosXPagina, filtros){
        const productos = this.buscarTodos()
        const productosOrdenados = productos.sort((a, b) => b.cantidadVentas - a.cantidadVentas);

        const offset = (numeroPagina - 1) * elementosXPagina;
        return productosOrdenados.slice(offset, offset + elementosXPagina);
    }    
    
}   