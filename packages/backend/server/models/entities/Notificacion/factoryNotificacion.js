import { Usuario } from "../usuario.js";
import { Notificacion } from "./notificacion.js";
import { TipoUsuario, EstadoPedido } from "../enum.js";
import { Pedido } from "../Pedido/pedido.js";
import { Traductor } from '../Traductor/traductor.js';
import mensajesES from "../Traductor/mensajes/es.json" with { type: "json" };
import mensajesEN from "../Traductor/mensajes/en.json" with { type: "json" };

const traductor = new Traductor({ es: mensajesES, en: mensajesEN });
let lang = 'es';


export class FactoryNotificacion {

  crearSegunEstadoPedido(estadoPedido) {
    // Solo devuelve la clave, la traducción y reemplazo se hace en personalizarMensajePedido
    return estadoPedido;
  }

  crearSegunPedido(pedido) {
    const claveMensaje = pedido.estado;
    const valores = {
      COMPRADOR: pedido.obtenerNombreComprador(),
      PRODUCTOS: pedido.obtenerListaProductos(),
      PRECIO: pedido.calcularTotal(),
      DIRECCION: pedido.direccionEntrega.obtenerDireccion()
    };
    const mensajePersonalizado = traductor.traducir({
      clave: claveMensaje,
      idioma: lang,
      valores
    });
    let receptor = this.identificarReceptor(pedido.estado);

    if (receptor === TipoUsuario.Comprador) {
      receptor = pedido.comprador;
    } else if (receptor === TipoUsuario.Vendedor) {
      receptor = pedido.obtenerVendedor();
    }

    if(pedido.estado === EstadoPedido.Pendiente){
      const notifVendedor= new Notificacion(receptor._id ?? receptor, mensajePersonalizado);
      const notifComprador = new Notificacion(pedido.comprador._id ?? pedido.comprador, mensajePersonalizado);
      return [notifVendedor, notifComprador];
    }

    return new Notificacion(receptor._id ?? receptor, mensajePersonalizado);
  }

  identificarReceptor(estadoPedido) {
    switch (estadoPedido) {
      case EstadoPedido.Pendiente: return TipoUsuario.Vendedor;
      case EstadoPedido.Enviado: return TipoUsuario.Comprador;
      case EstadoPedido.Cancelado: return TipoUsuario.Vendedor;
      default: throw new Error(`Estado de pedido desconocido: ${estadoPedido}`);
    }
  }
}


