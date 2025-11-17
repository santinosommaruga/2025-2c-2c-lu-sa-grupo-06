const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000'; // Es el puerto en el que levanté el back

const token = localStorage.getItem('authToken');

export const getProductsSlowly = (productos) => new Promise((resolve) => {
  setTimeout(() => {
    resolve(productos)
  }, 1000)
})


export async function obtenerProductoPorId(id) {
  const response = await fetch(`${BASE_URL}/productos/${id}`);
  if (!response.ok) {
    throw new Error('Error al obtener el producto');
  }
  return response.json();
} 


export const obtenerProductos = async (pagina, filtros = {}) => {
    
    const params = new URLSearchParams();
    params.append('pagina', pagina);

    // Añadimos la categoría SI EXISTE
    if (filtros.categoria) {
      params.append('categoria', filtros.categoria);
    }

    if (filtros.orden) {
      params.append('orden', filtros.orden); 
    }

    if(filtros.maxPrice){
      params.append('max_price', filtros.maxPrice);
    }

    if(filtros.minPrice){
      params.append('min_price', filtros.minPrice);
    }

    // Añadimos el término de búsqueda SI EXISTE
    if (filtros.search && filtros.search.trim() !== '') {
      params.append('titulo', filtros.search.trim());
    }

    if (filtros.vendedor) {
      params.append('vendedor', filtros.vendedor);
    }

    // Esto crea URLs como:
    // /api/productos?pagina=1
    // /api/productos?pagina=1&categoria=remeras
    const response = await fetch (`${BASE_URL}/productos?${params.toString()}`);

    return await response.json();
};


export const eliminarProducto = async (id) => {
  const response = await fetch(`${BASE_URL}/productos/${id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${token}`,
    },
  });
  if (!response.ok) {
    throw new Error('Error al eliminar el producto');
  }
  return response.json();
};


export const crearProducto = async (productoData) => {
  const response = await fetch(`${BASE_URL}/productos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(productoData),
  });
  if (!response.ok) {
    throw new Error('Error al crear el producto');
  }
  return response.json();
};


export const actualizarProducto = async (id, productoData) => {
  const response = await fetch(`${BASE_URL}/productos/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify(productoData),
  });
  if (!response.ok) {
    throw new Error('Error al actualizar el producto');
  }
  return response.json();
};