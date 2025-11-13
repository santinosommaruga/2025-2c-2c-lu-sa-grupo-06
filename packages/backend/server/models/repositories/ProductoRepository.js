import { Producto } from "../entities/Producto/producto.js";
import { ProductoModel} from "../schemas/ProductoSchema.js";
import mongoose from 'mongoose';
import { CategoriaModel } from "../schemas/CategoriaSchema.js";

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

    async buscarPorVendedor(idVendedor){
        return await this.model.find({vendedor: idVendedor}).populate('vendedor');
    }

    async actualizar(productoModificado, id) {
        return await this.model.findByIdAndUpdate(id, productoModificado, { new: true }).populate('vendedor');
    }

    async buscarTodos(filtros = {}){
//        return this.productos //ver lo de los filtros
        const filtrosArmados = await this.construirFiltros(filtros)
        return await this.model.find(filtrosArmados).populate('vendedor').populate('categorias');
    }

    async eliminar(id){
        return await this.model.findByIdAndDelete(id).populate('vendedor');
    }

    async buscarPorPagina(numeroPagina, elementosXPagina, filtros, ordenamiento){
        const offset = (numeroPagina - 1) * elementosXPagina;
        const filtrosArmados = await this.construirFiltros(filtros)
        const ordenArmado = this.construirOrden(ordenamiento)
        return await this.model
        .find(filtrosArmados)
        .skip(offset)
        .limit(elementosXPagina)
        .populate('vendedor')
        .populate('categorias')
        .sort(ordenArmado);
        
    }  

    async contarTodos(filtros){
        const filtrosArmados = await this.construirFiltros(filtros)
        return await this.model.countDocuments(filtrosArmados);
    }

    async construirFiltros(filtros){

        const filtrosArmados = {};
        
        if (filtros.titulo) {
            filtrosArmados.titulo = { $regex: filtros.titulo, $options: 'i' };
        }
                
        // --- Filtro por Categoría (Nombre) ---
        /*
        if (filtros.categoria) {
            const regex = new RegExp(filtros.categoria, 'i');
            const categoriaDoc = await CategoriaModel.findOne({ nombre: regex });
            if (categoriaDoc) {
                filtrosArmados.categorias = categoriaDoc._id;
            } else {
                filtrosArmados.categorias = new mongoose.Types.ObjectId(); 
            }
        }
        */

        // --- Filtro por Categorías (Tiene en cuenta si son varias las categorias) ---
        if (filtros.categoria) {
        
            const arrayFiltros = filtros.categoria.split(",")
            const categoriasFiltro = Array.isArray(arrayFiltros)
                ? arrayFiltros
                : [arrayFiltros];

            const categoriasDocs = await CategoriaModel.find({
                nombre: { $in: categoriasFiltro.map(cat => new RegExp(cat, 'i')) }
            });

            if (categoriasDocs.length > 0) {
                filtrosArmados.categorias = { $in: categoriasDocs.map(c => c._id) };
            } else {
                filtrosArmados.categorias = { $in: [] };
            }
        }



        if (filtros.min_price !== undefined || filtros.max_price !== undefined) {
            filtrosArmados.precio = {};

            if (filtros.min_price !== undefined) {
                filtrosArmados.precio.$gte = Number(filtros.min_price);
            }

            if (filtros.max_price !== undefined) {
                filtrosArmados.precio.$lte = Number(filtros.max_price);
            }
            
        }

        //Filtro por vendedor
        if (filtros.vendedor) {
            if (mongoose.Types.ObjectId.isValid(filtros.vendedor)) {
                filtrosArmados.vendedor = new mongoose.Types.ObjectId(filtros.vendedor);
            } else {
                return res.status(400).json({ 
                    error: 'ID de vendedor no válido' 
                });
            }
        } 
        
        return filtrosArmados
    }

    construirOrden(orden){
        //ORDEN
        const ordenArmado = {};

        if (orden === 'precio_asc') {
            ordenArmado.precio = 1;           //Precio ascendente
        } else if (orden === 'precio_desc') {
            ordenArmado.precio = -1;          //Precio descendente
        } else if (orden === 'ventas_desc') {
            ordenArmado.cantidadVentas = -1;  //Ventas descendente
        }   
        return ordenArmado 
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