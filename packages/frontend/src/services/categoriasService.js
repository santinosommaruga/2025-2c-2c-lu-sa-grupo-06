import {productos} from "../mockdata/productos.js";

const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000'; // Es el puerto en el que levanté el back


export async function obtenerCategorias() {
  const response = await fetch(`${BASE_URL}/categorias`);
  if (!response.ok) {
    throw new Error('Error al obtener las categorías');
  }
  return response.json();
}


export async function obtenerCategoriaPorId(categoriaId) {
  const response = await fetch(`${BASE_URL}/categorias/${categoriaId}`);
  if (!response.ok) {
    throw new Error('Error al obtener la categoría');
  }
  return response.json();
}