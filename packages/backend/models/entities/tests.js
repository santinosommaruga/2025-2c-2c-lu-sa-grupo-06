import { Usuario } from "./usuarios.js";
import { Pedido, DireccionEntrega, CambioEstadoPedido, ItemPedido } from "./pedidos.js";
import { EstadoPedido, TipoUsuario, Moneda } from "./enums.js";
import { Producto, Categoria } from "./productos.js"
import { Notificacion, FactoryNotificacion } from "./notificaciones.js";


/* PRUEBAS */ 

const lucas = new Usuario(2, "lucas", "lucas123@gmail.com", "3423425321", TipoUsuario.Vendedor, new Date())
const walter = new Usuario(1, "Walter", "elwalas@gmail.com", "1123343232", TipoUsuario.Comprador, new Date())
const banfield = new DireccionEntrega("Medrano", 930, 2, "A", 1416, "CABA", "CABA", "ARG", 123, 456)

const alfajor = new Producto("23", lucas, "alfajor", "Un rasta", [], 2000, Moneda.Peso_Arg, 5, [] , true)

const itemAlfajor = new ItemPedido(alfajor, 3)

const pedido1 = new Pedido(
    1,
    walter,
    [itemAlfajor],
    100,
    Moneda.Peso_Arg,
    banfield,
    EstadoPedido.En_Preparacion,
    new Date("2025-08-30"),
    [] 
)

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