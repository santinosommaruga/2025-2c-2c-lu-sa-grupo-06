
export class ItemPedido{
    constructor(producto, cantidad){
        this.producto = producto
        this.cantidad = cantidad
        this.precioUnitario = producto.obtenerPrecio()
    }

    subTotal(){ return this.cantidad * this.precioUnitario }

}



