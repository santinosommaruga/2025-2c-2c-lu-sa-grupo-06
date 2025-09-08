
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

    obtenerVendedor(){
        return this.items[0].producto.vendedor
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


    obtenerListaProductos(){
        return this.items.map(it => it.producto.titulo).join(", ")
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

    obtenerDireccion(){
        return this.calle + " " + this.altura + " " + ((this.piso  + this.departamento) || "") + ", " + this.ciudad + ", " + this.pais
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


new DireccionEntrega({
    calle: "Medrano",
    altura: 930,
    piso: 2,
    departamento: "A",
    codigoPostal: 1416,
    ubicacion: {
        ciudad: "CABA",
        provincia: "CABA",
        pais: "ARG"
    },
    coordenadas: {
        lat: 123,
        lon: 456
    }
});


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




