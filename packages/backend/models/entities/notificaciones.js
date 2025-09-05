import{ TipoUsuario, EstadoPedido } from "./enums.js";
import{ Pedido, ItemPedido } from "./pedidos.js";
import{ Producto } from "./productos.js";
import{ Usuario } from "./usuarios.js";

export class Notificacion{
    constructor(usuarioDestino, mensaje) {
        this.id = null;
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = new Date;
        this.leida = false;
        this.fechaLeida = null;
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date();
    }

    enviar(){
        //TODO
        return true
    }
}


export class FactoryNotificacion{

    crearSegunEstadoPedido(estadoPedido){
        
        let mensaje = null

        switch(estadoPedido){
            case EstadoPedido.Pendiente : mensaje = "X realizo una compra de Y, con un precio de Z, a la direccion W"; break;
            case EstadoPedido.Enviado : mensaje = "Tu pedido esta en camino"; break;
            case EstadoPedido.Cancelado : mensaje = "Un pedido fue cancelado"; break;
            default: break;
        }

        return
    }

    crearSegunPedido(pedido){
        let mensaje = this.crearSegunEstadoPedido(pedido.estado)
        let receptor = this.receptor(pedido.estado)

        if(receptor == TipoUsuario.Comprador){
            receptor = pedido.Comprador;
        }
        else if(receptor == TipoUsuario.Vendedor){
            receptor = pedido.items.first().producto.vendedor
        }

        notificacion = new Notificacion(receptor, mensaje)

        return notificacion
    }

    receptor(estadoPedido){

        let receptor = null
        
        switch(estadoPedido){
            case EstadoPedido.Pendiente : receptor = TipoUsuario.Vendedor; break;
            case EstadoPedido.Enviado : receptor = TipoUsuario.Comprador; break;
            case EstadoPedido.Cancelado : receptor = TipoUsuario.Vendedor; break;
            default: break;
        }

        return receptor
    }

}