import{ EstadoPedido } from "../enum.js";
import { Usuario } from "../usuario.js";


export class Pedido {
    
    constructor(comprador, moneda, direccionEntrega) {
        this.id = null;
        this.comprador = comprador;
        this.items = [];
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = EstadoPedido.Pendiente;
        this.fechaCreacion = new Date();
        this.historialEstados = []; 
    }

    validarStock(){ return this.items.every((i) => i.producto.estaDisponible(i.cantidad)); } // Retorna true si todos los productos están disponibles en la cantidad solicitada

    obtenerListaProductos(){ return this.items.map(it => it.producto.titulo).join(", ") }
        
    agregarItem(item){ this.items.push(item) }

    calcularTotal(){ return this.items.map(i => i.subTotal()).reduce((acc, num) => acc + num, 0); }

    obtenerVendedor(){
        if(this.items.length === 0){
            throw new Error('El pedido no tiene items');
        } 
        return this.items[0].producto.vendedor
    } 

    actualizarEstado(nuevoEstado, usuario, motivo){
        /*
        switch(this.estado){
            case EstadoPedido.Pendiente : if(nuevoEstado != EstadoPedido.Confirmado || nuevoEstado != EstadoPedido.Cancelado){ throw new Error('Cambio de estado no aceptado')};
            case EstadoPedido.Confirmado : if(nuevoEstado != EstadoPedido.En_Preparacion || nuevoEstado != EstadoPedido.Cancelado){ throw new Error('Cambio de estado no aceptado')};
            case EstadoPedido.En_Preparacion : if(nuevoEstado != EstadoPedido.Enviado || nuevoEstado != EstadoPedido.Cancelado){ throw new Error('Cambio de estado no aceptado')};
            case EstadoPedido.Enviado : if(nuevoEstado != EstadoPedido.Entregado || nuevoEstado != EstadoPedido.Cancelado){ throw new Error('Cambio de estado no aceptado')};
            case EstadoPedido.Entregado : throw new Error('Cambio de estado no aceptado');
            case EstadoPedido.Cancelado : throw new Error('Cambio de estado no aceptado');
            
        }*/
        
        const estadoNuevo = new CambioEstadoPedido(new Date(), nuevoEstado, this, usuario, motivo)

        this.historialEstados.push(estadoNuevo)
        this.estado = nuevoEstado
    }

}