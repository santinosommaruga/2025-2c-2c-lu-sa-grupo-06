import mongoose from 'mongoose';
import { Producto } from '../entities/Producto/producto.js';

const productoSchema = new mongoose.Schema({
    vendedor:{ type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
    titulo:{ type: String, required: true },
    descripcion:{ type: String},
    categorias:{ type: [mongoose.Schema.Types.ObjectId], ref: 'Categoria' },
    precio:{ type: Number, required: true, min: 0 },
    moneda:{ type: String, enum: ['PESO_ARG', 'DOLAR_USA', 'REAL'], required: true },
    stock:{type: Number, min: 0},
    fotos:[{type: String, trim: true}],
    activo:{type: Boolean},
    cantidadVentas:{type: Number, min: 0}
});

productoSchema.loadClass(Producto)
export const ProductoModel = mongoose.model('Producto',productoSchema);