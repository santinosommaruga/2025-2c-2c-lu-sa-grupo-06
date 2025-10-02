import { Pedido } from "../entities/Pedido/Pedido.js";

export class PedidoRepository{
    constructor(){
        this.pedidos = [];
        this.nextId = 1;
    }

    async crear(pedido) {
        pedido.id = this.nextId++;
        this.pedidos.push(pedido);
        return pedido;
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

    async listarTodos(){
        return this.pedidos;
    }

}


