import mongoose from 'mongoose';
import { Producto } from '../entities/Producto/Producto.js';

const productoSchema = new mongoose.Schema({
    vendedor:{ type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
    titulo:{ type: String, required: true },
    descripcion:{ type: String},
    categorias:{ type: [String]},
    precio:{ type: Number, required: true, min: 0 },
    moneda:{ type: String, enum: ['Peso_Arg', 'Dolar_Usa', 'Real'], required: true },
    stock:{type: Number, min: 0},
    fotos:[{type: String, trim: true}],
    activo:{type: Boolean},
    cantidadVentas:{type: Number, min: 0}
});

productoSchema.loadClass(Producto)
export const ProductoModel = mongoose.model('Producto',productoSchema);