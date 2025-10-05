import { Pedido } from "../entities/Pedido/Pedido.js";
import {PedidoModel} from "../schemas/PedidoSchema.js"

export class PedidoRepository{
    constructor(){
        this.model = PedidoModel
    }

    async guardar(pedido) {
        const nuevoPedido = new this.model(pedido);
        await nuevoPedido.save();
        return await nuevoPedido.populate('comprador'); //no sé si acá va el populate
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

  /*  async listarTodos(){
        return this.model.find();
    } */

    async listarTodosPorPagina(page, limit, idUsuario) {
         const skip = (page - 1) * limit;

        return await this.model.find({ comprador: idUsuario }) // filtra por usuario
        .skip(skip)
        .limit(limit)
        .populate('comprador')
        .populate('items.producto');
    }

    async eliminar(id) {
    return await this.model.findByIdAndDelete(id)
    .populate('comprador');
    }

    async contarTodos(idUsuario){
        return await this.model.countDocuments({ comprador: idUsuario }); //para la paginacion, cuenta total de pedidos para ese usuario
    }



}


