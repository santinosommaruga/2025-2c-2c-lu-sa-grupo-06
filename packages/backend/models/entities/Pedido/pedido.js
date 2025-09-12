import{ EstadoPedido, estados } from "../enum.js";
import { Usuario } from "../usuario.js";
import { CambioEstadoPedido } from "./cambioEstadoPedido.js";
import { DireccionEntrega } from "./direccionEntrega.js";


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

        if(this.estado == EstadoPedido.Cancelado || this.estado == EstadoPedido.Entregado){ 
            throw new Error(`No se puede cambiar el estado ${this.estado}`); }
            
        if((this.obtenerNumeroEstado(this.estado) +1 != this.obtenerNumeroEstado(nuevoEstado)) && (nuevoEstado != EstadoPedido.Cancelado)){
             throw new Error(`No se puede cambiar del estado ${this.estado} al estado ${nuevoEstado}`); }
        
        const estadoNuevo = new CambioEstadoPedido(new Date(), nuevoEstado, this, usuario, motivo)

        this.historialEstados.push(estadoNuevo)
        this.estado = nuevoEstado
    }


    obtenerNumeroEstado(estado){
        return estados.indexOf(estado);
    }
}