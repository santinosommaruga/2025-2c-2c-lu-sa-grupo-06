import {productos} from "../mockdata/productos.js";
const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000'; // Es el puerto en el que levanté el back

export const getProductsSlowly = () => new Promise((resolve) => {
  setTimeout(() => {
    resolve(productos)
  }, 1000)
})

export async function obtenerProductos(pagina) {
  const response = await fetch(`${BASE_URL}/productos?pagina=${pagina}`);
  if (!response.ok) {
    throw new Error('Error al obtener los productos');
  }
  return response.json();
}

export async function obtenerProductoPorId(id) {
  const response = await fetch(`${BASE_URL}/productos/${id}`);
  if (!response.ok) {
    throw new Error('Error al obtener el producto');
  }
  return response.json();
}