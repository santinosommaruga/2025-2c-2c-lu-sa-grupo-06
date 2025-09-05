
import{ Usuario } from "./usuarios.js";
import{ Producto , Categoria } from "./productos.js";
import{ TipoUsuario, Moneda, EstadoPedido } from "./enums.js";



export class Pedido {
    
    constructor(id, comprador, items, total, moneda, direccionEntrega) {
        this.id = id;
        this.comprador = comprador;
        this.items = items;
        this.total = total;
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = EstadoPedido.Pendiente;
        this.fechaCreacion = new Date();
        this.historialEstados = []; 
    }


  

    calcularTotal(){
        return this.items.map(i => i.subTotal()).reduce((acc, num) => acc + num, 0);
    }

    actualizarEstado(nuevoEstado, usuario, motivo){
        const estadoNuevo = new CambioEstadoPedido
        estadoNuevo.fecha = new Date()
        estadoNuevo.estado = nuevoEstado
        estadoNuevo.pedido = this
        estadoNuevo.usuario = usuario
        estadoNuevo.motivo = motivo

        this.historialEstados.push(estadoNuevo)
        this.estado = nuevoEstado
    }


    validarStock() {
        // Retorna true si todos los productos están disponibles en la cantidad solicitada
        return this.items.every((i) => i.producto.estaDisponible(i.cantidad));
    }
        
}


export class CambioEstadoPedido {
    constructor(fecha, estado, pedido, usuario, motivo) {
        this.fecha = fecha;
        this.estado = estado;
        this.pedido = pedido;
        this.usuario = usuario;
        this.motivo = motivo;
    }
}

export class DireccionEntrega{
    constructor(calle, altura, piso, departamento, codigoPostal, ciudad, provincia, pais, lat, lon) {
        this.calle = calle; 
        this.altura = altura;
        this.piso = piso;
        this.departamento= departamento;
        this.codigoPostal = codigoPostal;
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
        this.lat = lat;
        this.lon = lon;
    }
}


/*
export class DireccionEntrega {
    constructor({ calle, altura, piso, departamento, codigoPostal, ubicacion, coordenadas }) {
        this.calle = calle;
        this.altura = altura;
        this.piso = piso;
        this.departamento = departamento;
        this.codigoPostal = codigoPostal;
        this.ubicacion = ubicacion;       // { ciudad, provincia, pais }
        this.coordenadas = coordenadas;   // { lat, lon }
    }
}

*/

    
export class ItemPedido{
    constructor(producto, cantidad){
        this.producto = producto
        this.cantidad = cantidad
        this.precioUnitario = producto.obtenerPrecio()
    }


    subTotal(){
        return this.cantidad * this.precioUnitario
    }
}




/*  PRUEBAS  */ 


const walter = new Usuario(1, "Walter", "elwalas@gmail.com", "1123343232", TipoUsuario.Comprador, new Date)
const banfield = new DireccionEntrega("Medrano", 930, 4, "B", 1416, "CABA", "CABA", "ARG", 123, 456)

const alfajor = new Producto("23", walter, "alfajor", "Un rasta", [], 2000, Moneda.Peso_Arg, 5, [] , true)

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