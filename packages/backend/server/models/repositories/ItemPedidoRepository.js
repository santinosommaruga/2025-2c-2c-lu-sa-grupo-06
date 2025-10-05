import { ItemPedidoModel } from '../schemas/ItemPedidoSchema.js';

export class ItemPedidoRepository {

    constructor() {
        this.itemPedidoModel = ItemPedidoModel;
    }
    async guardar(itemPedido) {
        const nuevoItem = new this.itemPedidoModel(itemPedido);
        return await nuevoItem.save();
    }

    async obtenerPorId(id) {
        return await this.itemPedidoModel.findById(id);
    }

    async listarTodos() {
        return await this.itemPedidoModel.find();
    }

    async actualizar(id, itemPedido) {
        return await this.itemPedidoModel.findByIdAndUpdate(id, itemPedido, { new: true });
    }

    async eliminar(id) {
        return await this.itemPedidoModel.findByIdAndDelete(id);
    }
}
