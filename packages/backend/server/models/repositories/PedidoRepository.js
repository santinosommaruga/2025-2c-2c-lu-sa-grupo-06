import { Pedido } from "../entities/Pedido/Pedido.js";
import {PedidoModel} from "../schemas/PedidoSchema.js"

export class PedidoRepository{
    constructor(){
        this.model = PedidoModel
    }

    async guardar(pedido) {
        const nuevoPedido = new this.model(pedido);
        await nuevoPedido.save();
        return await nuevoPedido.populate('comprador'); 
    }

    async actualizar(id, pedidoModificado) {
        return await this.model.findByIdAndUpdate(id, pedidoModificado, { new: true })
        .populate('comprador')
        .populate('items.producto');
    } 

    async obtenerPorId(id){
        return this.model.findById(id)
        .populate('comprador')
        .populate('items.producto');
    }

    async listarTodosPorPagina(page, limit, filtroSegunUsuario) {
        const skip = (page - 1) * limit;

        return await this.model.find(filtroSegunUsuario) // filtra por usuario
        .skip(skip)
        .limit(limit)
        .populate('comprador')
        .populate('items.producto');
    }

    async eliminar(id) {
    return await this.model.findByIdAndDelete(id)
    .populate('comprador');
    }

    async contarTodos(filtroSegunUsuario){
        return await this.model.countDocuments(filtroSegunUsuario); //para la paginacion, cuenta total de pedidos para ese usuario
    }



}


