import mensajesES from "../../../mensajes_idiomas/mensaje_es.json" with { type: "json" };
import mensajesEN from "../../../mensajes_idiomas/mensaje_en.json" with { type: "json" };
import { Usuario } from "../usuario.js";
import { Notificacion } from "./notificacion.js";
import { TipoUsuario, EstadoPedido } from "../enum.js";
import { Pedido } from "../Pedido/pedido.js";

const mensajes = {es: mensajesES, en: mensajesEN};
let lang = 'en';


export class FactoryNotificacion{

    crearSegunEstadoPedido(estadoPedido){
       
        const mensajesIdioma = mensajes[lang] || mensajes["es"]; // Tomamos como predeterminado el español
        
        const mensajeBase = mensajesIdioma[estadoPedido];
            if (!mensajeBase) throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        return mensajeBase;


    }

    crearSegunPedido(pedido){
        let mensaje = this.crearSegunEstadoPedido(pedido.estado)
        let mensajePersonalizado = this.personalizarMensajePedido(mensaje, pedido)
        let receptor = this.identificarReceptor(pedido.estado)

        if(receptor == TipoUsuario.Comprador){
            receptor = pedido.comprador;
        }
        else if(receptor == TipoUsuario.Vendedor){
            receptor = pedido.obtenerVendedor()
        }

        let notificacion = new Notificacion(receptor, mensajePersonalizado)

        return notificacion
    }

    identificarReceptor(estadoPedido){
        
        switch(estadoPedido){
            case EstadoPedido.Pendiente : return TipoUsuario.Vendedor;
            case EstadoPedido.Enviado : return TipoUsuario.Comprador;
            case EstadoPedido.Cancelado : return TipoUsuario.Vendedor;
            default: throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        }

    }

    personalizarMensajePedido(mensajeGenerico, pedido){
        const mensajePersonalizado = mensajeGenerico.replace("COMPRADOR", pedido.comprador.obtenerNombre())
                                                    .replace("PRODUCTOS", pedido.obtenerListaProductos())
                                                    .replace("PRECIO", pedido.calcularTotal())
                                                    .replace("DIRECCION", pedido.direccionEntrega.obtenerDireccion())

        return mensajePersonalizado
    }

    
}

