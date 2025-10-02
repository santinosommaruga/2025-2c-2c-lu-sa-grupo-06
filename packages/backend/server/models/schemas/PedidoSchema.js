import mongoose from 'mongoose';
import { Pedido } from '../entities/Pedido/Pedido.js'

const PedidoSchema = new mongoose.Schema({
    comprador: { type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
    items: [
        {
            producto: { type: mongoose.Schema.Types.ObjectId, ref: 'Producto' },
            cantidad: { type: Number, min: 1, required: true },
            precioUnitario:{ type: Number, min: 0}
        }
    ],
    moneda: { type: String, enum: ['Peso_Arg', 'Dolar_Usa', 'Real'], required: true },
    direccionEntrega: {
        calle: { type: String, required: true},
        altura: { type: Number, required: true},
        codigoPostal: { type: String, required: true},
        ciudad: { type: String, required: true},
        provincia:{ type: String, required: true},
        pais : { type: String, required: true},
        coordenadas : {
            lat : { type: String, required: true },
            long : { type: String, required: true }
        }
    },
    estado: { type: String, enum: ['Pendiente', 'Confirmado', 'En_Preparacion', 'Enviado', 'Entregado', 'Cancelado'] },
    fechaCreacion: { type: Date, default: Date.now },
    historialEstados : [ 
        {
            fecha : { type : Date },
            estado: { type: String, enum: ['Pendiente', 'Confirmado', 'En_Preparacion', 'Enviado', 'Entregado', 'Cancelado'] },
            motivo : { type: String, required: true }
        }
     ]
})


/* constructor(comprador, moneda, direccionEntrega) {
        this.id = null;
        this.comprador = comprador;
        this.items = [];
        this.moneda = moneda;
        this.direccionEntrega = direccionEntrega;
        this.estado = EstadoPedido.Pendiente;
        this.fechaCreacion = new Date();
        this.historialEstados = []; 
    }
        
     constructor(producto, cantidad){
        this.producto = producto
        this.cantidad = cantidad
        this.precioUnitario = producto.obtenerPrecio()
    }
         constructor(calle, altura, codigoPostal, ciudad, provincia, pais, coordenadas) {
        this.calle = calle; 
        this.altura = altura;
        this.codigoPostal = codigoPostal;
        this.ciudad = ciudad;
        this.provincia = provincia;
        this.pais = pais;
        this.coordenadas = coordenadas;  // { lat, lon }
    }*/