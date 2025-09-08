import{ TipoUsuario, EstadoPedido, Moneda } from "./enums.js";
import{ Pedido, ItemPedido, DireccionEntrega, CambioEstadoPedido } from "./pedidos.js";
import{ Producto , Categoria } from "./productos.js";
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
        let mensajePersonalizado = this.personalizarPedido(mensaje, pedido)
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

    personalizarPedido(mensajeGenerico, pedido){

        const mensajePersonalizado = mensajeGenerico.replace("COMPRADOR", pedido.comprador.obtenerNombre())
                                                    .replace("PRODUCTOS", pedido.obtenerListaProductos())
                                                    .replace("PRECIO", pedido.calcularTotal())
                                                    .replace("DIRECCION", pedido.direccionEntrega.obtenerDireccion())

        return mensajePersonalizado
    }

}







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
const mensaje = factory.crearSegunEstadoPedido(EstadoPedido.Pendiente, "en");
console.log(`Mensaje: ${mensaje}`);
const mensajePersonalizado = factory.personalizarPedido(mensaje, pedido1);
console.log(`Mensaje Personalizado: ${mensajePersonalizado}`);
