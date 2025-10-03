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
        await nuevoproducto.save();
        return await nuevoproducto.populate('vendedor');
        //este metodo puede guardar y actualizar, pero hay que poner una cosa mas
    }

    async buscarPorId(id){
       return await this.model.findById(id).populate('vendedor');
    }

    async update(id, productoModificado) {
        return await this.model.findByIdAndUpdate(id, productoModificado, { new: true }).populate('vendedor');
    }

    async buscarTodos(filtros){
//        return this.productos //ver lo de los filtros
      return await this.model.find(filtros).populate('vendedor');
    }

    async eliminar(id){
        return await this.model.findByIdAndDelete(id).populate('vendedor');
    }



    //no se bien como funciona pero creo que ahorraria la logica de abajo

    async buscarPorPagina(numeroPagina, elementosXPagina, filtros){
        const offset = (numeroPagina - 1) * elementosXPagina;
        const productos = await this.buscarTodos(filtros);
        return productos.slice(offset, offset + elementosXPagina);
    } // ver si se puede dejar así 

    //creo que estos de acá abajo ya no hacen falta??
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