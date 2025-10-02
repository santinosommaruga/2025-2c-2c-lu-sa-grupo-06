import mongoose from 'mongoose';
import { Producto } from '../entities/Producto/Producto';

const ProductoSchema = new mongoose.Schema({
    vendedor:{
        //creo que hay que crear un schema de vendedor
    },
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
    fotos:{type: String, trim: true},
    activo:{type: Boolean},
    cantidadVentas:{type: Number, min: 0}
});

ProductoSchema.loadClass(Producto)
export const ProductoModel = mongoose.model('Producto',ProductoSchema);