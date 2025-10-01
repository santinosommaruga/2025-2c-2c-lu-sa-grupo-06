import { Usuario } from "./server/models/entities/Usuario.js";
import { Pedido } from "./server/models/entities/Pedido/pedido.js";
import { EstadoPedido, TipoUsuario, Moneda } from "./server/models/entities/enum.js";
import { Producto} from "./server/models/entities/Producto/Producto.js";
import { Notificacion } from "./server/models/entities/Notificacion/notificacion.js";
import { FactoryNotificacion } from "./server/models/entities/Notificacion/factoryNotificacion.js";
import { DireccionEntrega } from "./server/models/entities/Pedido/DireccionEntrega.js";
import { ItemPedido } from "./server/models/entities/Pedido/itemPedido.js";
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
const mensajePersonalizado = factory.crearSegunPedido(pedido1);
console.log(`Mensaje Personalizado: ${mensajePersonalizado.mensaje}`);

const notificacion1 = new Notificacion(lucas, mensajePersonalizado);
const fechaDeAlta = notificacion1.fechaAlta;
console.log(`Notificacion para: ${notificacion1.usuarioDestino.nombre}, mensaje: ${mensajePersonalizado.mensaje}, fecha de alta: ${fechaDeAlta}`)

/*
const notificacion2 = factory.crearSegunPedido(pedido1);
console.log(`Notificacion para: ${notificacion2.usuarioDestino.nombre}, mensaje: ${notificacion2.mensaje}, fecha de alta: ${notificacion2.fechaAlta}`)

console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.Confirmado, lucas, "Todo bien")
console.log(`Estado actual del pedido: ${pedido1.estado}`);
pedido1.actualizarEstado(EstadoPedido.En_Preparacion, lucas, "Todo bien")
console.log(`Estado actual del pedido: ${pedido1.estado}`);
*/