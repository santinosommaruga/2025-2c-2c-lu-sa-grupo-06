import { Pedido } from "../entities/Pedido/Pedido.js";
import {PedidoModel} from "../schemas/PedidoSchema.js"

export class PedidoRepository{
    constructor(){
        this.model = PedidoModel
    }

   /* async crear(pedido) {
        pedido.id = this.nextId++;
        this.pedidos.push(pedido);
        return pedido;
    }*/

    async guardar(producto) {
        
        const nuevoproducto = new this.model(producto);
        return await nuevoproducto.save();
        //este metodo puede guardar y actualizar, pero hay que poner una cosa mas
    }


    async actualizar(id, pedidoModificado){
        const indice = this.pedidos.findIndex(p => p.id === id);
        if(indice === -1){
            return null
        }
        const pedidoModificadoConId = {
            ...this.pedidos[indice],
            ...pedidoModificado
        }
        this.pedidos[indice] = pedidoModificadoConId;
        return pedidoModificadoConId;
    }

    async obtenerPorId(id){
        return this.pedidos.filter( (p) => p.id === id)[0]
    }

  /*  async listarTodos(){
        return this.model.find();
    } */

    async listarTodosPorPagina(page, limit, idUsuario) {
         const skip = (page - 1) * limit;

    return await PedidoModel.find({ comprador: idUsuario }) // filtra por usuario
    .skip(skip)
    .limit(limit)
    .populate("comprador")            
    .populate("items.producto");       
}


}


