import { Usuario } from "./models/entities/usuario.js";
import { Pedido } from "./models/entities/Pedido/pedido.js";
import { EstadoPedido, TipoUsuario, Moneda } from "./models/entities/enum.js";
import { Producto} from "./models/entities/Producto/producto.js";
import { Notificacion } from "./models/entities/Notificacion/notificacion.js";
import { FactoryNotificacion } from "./models/entities/Notificacion/factoryNotification.js";
import { DireccionEntrega } from "./models/entities/Pedido/direccionEntrega.js";
import { ItemPedido } from "./models/entities/Pedido/itemPedido.js";
//import { CambioEstadoPedido } from "./models/entities/Pedido/cambioEstadoPedido.js";




/* PRUEBAS */ 

const lucas = new Usuario("lucas", TipoUsuario.Vendedor)
const walter = new Usuario("Walter", TipoUsuario.Comprador)
const banfield = new DireccionEntrega("Medrano", 930, 1416, "CABA", "CABA", "ARG", (123, 456))

const alfajor = new Producto(lucas, "alfajor", 2000, Moneda.Peso_Arg, 5)

const itemAlfajor = new ItemPedido(alfajor, 3)

const pedido1 = new Pedido(
    walter,
    Moneda.Peso_Arg,
    banfield
)

pedido1.agregarItem(itemAlfajor)

const suma = pedido1.calcularTotal()

console.log(`El total del pedido es: ${suma}`)

const factory = new FactoryNotificacion();
const mensaje = factory.crearSegunEstadoPedido(EstadoPedido.Pendiente);
console.log(`Mensaje: ${mensaje}`);
const mensajePersonalizado = factory.personalizarMensajePedido(mensaje, pedido1);
console.log(`Mensaje Personalizado: ${mensajePersonalizado}`);


const notificacion1 = new Notificacion(lucas, mensajePersonalizado);
const fechaDeAlta = notificacion1.fechaAlta;
console.log(`Notificacion para: ${notificacion1.usuarioDestino.nombre}, mensaje: ${notificacion1.mensaje}, fecha de alta: ${fechaDeAlta}`)


const notificacion2 = factory.crearSegunPedido(pedido1);
console.log(`Notificacion para: ${notificacion2.usuarioDestino.nombre}, mensaje: ${notificacion2.mensaje}, fecha de alta: ${notificacion2.fechaAlta}`)

console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.Confirmado, lucas, "Todo bien")
console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.En_Preparacion, lucas, "Todo bien")
console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.Entregado, lucas, "Todo bien")
console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.Entregado, lucas, "Todo bien")