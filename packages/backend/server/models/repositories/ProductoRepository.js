import { Producto } from "../entities/Producto/Producto.js";
import { ProductoModel} from "../schemas/ProductoSchema.js";

export class ProductoRepository{
    
    constructor(){
        this.model = ProductoModel
    }

    // async crear(producto){
    //     producto.id = this.nextId++;
    //    this.productos.push(producto)
    //     return producto
    // }
    
    async guardar(producto) {
        
        const nuevoproducto = new this.model(producto);
        return await nuevoproducto.save();
        //este metodo puede guardar y actualizar, pero hay que poner una cosa mas
    }

    async buscarPorId(id){
       // return this.productos.filter( (p) => p.id === id)[0]
       return await this.model.findById(id);
    }

/*
  async save(alojamiento) {
        const nuevoAlojamiento = new this.model(alojamiento);
        return await nuevoAlojamiento.save();
    }
    async update(id, alojamientoModificado) {
        return await this.model.findByIdAndUpdate(id, alojamientoModificado, { new: true });
    }
*/
    async buscarTodos(filtros){
//        return this.productos //ver lo de los filtros
      return await this.model.findById(id);
    }



    async eliminar(id){
        // const indice = this.productos.findIndex(prod => prod.id === id)
        // if(indice === -1) return null
        // const producto = this.productos[indice]
        // this.productos.splice(indice, 1)
        // return producto
        return await this.model.findByIdAndDelete(id);
    }

    // async actualizar(id, productoModificado){
    //     const indice = this.productos.findIndex(p => p.id === id);
    //     if(indice === -1) return null
    //     const productoActualizado = {
    //         ...this.productos[indice],
    //         ...productoModificado
    //     }
    //     this.productos[indice] = productoActualizado
    //     return productoActualizado
    // }

    async encontrarPorFiltros(filtros = {}){
        return await this.model.find(filtros);
    }

    //no se bien como funciona pero creo que ahorraria la logica de abajo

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