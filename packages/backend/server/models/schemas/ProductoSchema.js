import mongoose from 'mongoose';
import { Producto } from '../entities/Producto/Producto.js';

const ProductoSchema = new mongoose.Schema({
    vendedor:{ type: mongoose.Schema.Types.ObjectId, ref: 'Usuario' },
    titulo:{
        type: String,
        required: true    
    },
    descripcion:{
        type: String,

    },
    categorias:{
        
    },
    precio:{
        type: Number,
        required: true,
        min: 0
    },
    moneda:{},
    stock:{type: Number, min: 0},
    fotos:[{type: String, trim: true}],
    activo:{type: Boolean},
    cantidadVentas:{type: Number, min: 0}
});

ProductoSchema.loadClass(Producto)
export const ProductoModel = mongoose.model('Producto',ProductoSchema);