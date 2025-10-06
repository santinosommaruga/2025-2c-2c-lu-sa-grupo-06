import { Producto } from "../entities/Producto/producto.js";
import { ProductoModel} from "../schemas/ProductoSchema.js";

export class ProductoRepository{
    
    constructor(){
        this.model = ProductoModel
    }

    async guardar(producto) {
        const nuevoproducto = new this.model(producto);
        await nuevoproducto.save();
        return await nuevoproducto.populate('vendedor');
    }

    async buscarPorId(id){
       return await this.model.findById(id).populate('vendedor');
    }

    async actualizar(productoModificado) {
        return await this.model.findByIdAndUpdate(productoModificado.id, productoModificado, { new: true }).populate('vendedor');
    }

    async buscarTodos(filtros = {}){
//        return this.productos //ver lo de los filtros
      return await this.model.find(filtros).populate('vendedor').populate('categorias');
    }

    async eliminar(id){
        return await this.model.findByIdAndDelete(id).populate('vendedor');
    }

    async buscarPorPagina(numeroPagina, elementosXPagina, filtros, ordenamiento){
        const offset = (numeroPagina - 1) * elementosXPagina;
        return await this.model
        .find(filtros)
        .skip(offset)
        .limit(elementosXPagina)
        .populate('vendedor')
        .populate('categorias')
        .sort(ordenamiento);
        
    }  

    async contarTodos(filtros){
        return await this.model.countDocuments(filtros);
    }


    /*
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
    */
    
}   