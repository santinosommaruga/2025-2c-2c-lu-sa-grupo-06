import{ TipoUsuario, EstadoPedido } from "./enums.js";
import{ Pedido, ItemPedido } from "./pedidos.js";
import{ Producto } from "./productos.js";
import{ Usuario } from "./usuarios.js";
import mensajesES from "../../mensajes_idiomas/mensaje_es.json" with { type: "json" };
import mensajesEN from "../../mensajes_idiomas/mensaje_en.json" with { type: "json" };

const mensajes = {es: mensajesES, en: mensajesEN};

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


    crearSegunEstadoPedido(estadoPedido, lang){
       
        const mensajesIdioma = mensajes[lang]; //|| mensajes["es"];
            if (!mensajesIdioma) throw new Error(`Idioma desconocido: ${lang}`);
        
        const mensajeBase = mensajesIdioma[estadoPedido];
            if (!mensajeBase) throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        return mensajeBase;


    }

    crearSegunPedido(pedido){
        let mensaje = this.crearSegunEstadoPedido(pedido.estado)
        let receptor = this.identificarReceptor(pedido.estado)

        if(receptor == TipoUsuario.Comprador){
            receptor = pedido.Comprador;
        }
        else if(receptor == TipoUsuario.Vendedor){
            receptor = pedido.items[0].producto.vendedor
        }

        let notificacion = new Notificacion(receptor, mensaje)

        return notificacion
    }

    identificarReceptor(estadoPedido){
        
        switch(estadoPedido){
            case EstadoPedido.Pendiente : return TipoUsuario.Vendedor;
            case EstadoPedido.Enviado : return TipoUsuario.Comprador;
            case EstadoPedido.Cancelado : return TipoUsuario.Vendedor;
            default: throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
        }
        return receptor
    }

}


/* PRUEBAS */ 

const factory = new FactoryNotificacion();
const mensaje = factory.crearSegunEstadoPedido(EstadoPedido.Pendiente, "en");
console.log(`Mensaje: ${mensaje}`);