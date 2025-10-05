import mongoose from 'mongoose';
import {Categoria} from '../entities/Producto/Categoria.js';

const categoriaSchema = new mongoose.Schema({
  nombre: { type: String, required: true, unique: true, trim: true, set: value => value.toUpperCase() }
});

categoriaSchema.index({ nombre: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });


categoriaSchema.loadClass(Categoria)
export const CategoriaModel = mongoose.model('Categoria', categoriaSchema);
