import { Usuario } from "./usuario.js";
import { Pedido } from "./Pedido/pedido.js";
import { EstadoPedido, TipoUsuario, Moneda } from "./enum.js";
import { Producto} from "./Producto/producto.js";
import { Notificacion } from "./Notificacion/notificacion.js";
import { FactoryNotificacion } from "./Notificacion/factoryNotification.js";
import { CambioEstadoPedido } from "./Pedido/cambioEstadoPedido.js";
import { DireccionEntrega } from "./Pedido/direccionEntrega.js";
import { ItemPedido } from "./Pedido/itemPedido.js";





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

const cambio1 = new CambioEstadoPedido(new Date("2025-08-30"), EstadoPedido.En_Preparacion, pedido1, walter, "Qcyo")
pedido1.historialEstados.push(cambio1)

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