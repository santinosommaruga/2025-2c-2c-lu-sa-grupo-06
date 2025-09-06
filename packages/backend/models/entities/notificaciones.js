import{ TipoUsuario, EstadoPedido } from "./enums.js";
import{ Pedido, ItemPedido } from "./pedidos.js";
import{ Producto } from "./productos.js";
import{ Usuario } from "./usuarios.js";

export class Notificacion{
    constructor(usuarioDestino, mensaje) {
        this.id = null;
        this.usuarioDestino = usuarioDestino;
        this.mensaje = mensaje;
        this.fechaAlta = new Date();
        this.leida = false;
        this.fechaLeida = null;
    }

    marcarComoLeida() {
        this.leida = true;
        this.fechaLeida = new Date();
    }

}


export class FactoryNotificacion{

    crearSegunEstadoPedido(estadoPedido){
        
        switch(estadoPedido){
            case EstadoPedido.Pendiente : return "X realizo una compra de Y, con un precio de Z, a la direccion W";
            case EstadoPedido.Enviado : return "Tu pedido esta en camino";
            case EstadoPedido.Cancelado : return "Tu pedido fue cancelado";
            default: throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        }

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
        
        switch(estadoPedido){
            case EstadoPedido.Pendiente : return TipoUsuario.Vendedor;
            case EstadoPedido.Enviado : return TipoUsuario.Comprador;
            case EstadoPedido.Cancelado : return TipoUsuario.Vendedor;
            default: throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        }
return receptor
    }

}