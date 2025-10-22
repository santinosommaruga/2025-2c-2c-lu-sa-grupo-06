import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import { productos } from '../../mockdata/productos.js'; //mock de productos
import { obtenerProductoPorId } from '../../services/productosService.js';
import "./productDetailPage.css";

const PLACEHOLDER_IMAGE = "https://via.placeholder.com/400x400?text=Sin+Imagen";

const formatCurrency = (amount, currencyCode) => {
  const isoCurrency = currencyCode === 'PESO_ARG' ? 'ARS' : currencyCode;
  try {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: isoCurrency,
    }).format(amount);
  } catch (error) {
    console.warn(`Error al formatear moneda: ${error.message}`);
    return `$${amount.toLocaleString('es-AR')}`;
  }
};

// Función helper para añadir la cantidad seleccionada al objeto producto
const conCantidad = (cantidad, producto) => ({ ...producto, cantidad });

const ProductoDetailPage = ({ carrito, actualizarCarrito }) => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [producto, setProducto] = useState();
  
  const obtenerProducto = async() =>{
    const producto = await obtenerProductoPorId(id);
    setProducto(producto);
  }

  useEffect(() => {
    obtenerProducto()
  }, [id])

  // Estado para la cantidad, por defecto 1
  const [cantidad, setCantidad] = useState(1);

  // Resetea la cantidad a 1 si el producto cambia (ej. navega a otro)
  useEffect(() => {
    setCantidad(1);
  }, [id, carrito]);
  
  const incrementarCantidad = () => {
    // Validamos contra el stock disponible
    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }
  };
  
  const decrementarCantidad = () => {
    // No permitimos bajar de 1
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const agregarAlCarrito = () => {
    actualizarCarrito(conCantidad(cantidad, producto));
    navigate("/"); // Opcional: navegar al home o al carrito
  };

  // --- Renderizado ---

  // Caso 1: Producto no encontrado
  if (!producto) {
    return (
      <div className="producto-detail-container">
        <div className="producto-header">
          <h1>Producto no encontrado</h1>
          <p>Lo sentimos, no pudimos encontrar el producto que buscas.</p>
        </div>
      </div>
    );
  }

  // Preparamos los datos para mostrar, es lo mismo que hacer vendedor = vendedor.producto, etc

  const { vendedor, nombreVendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos, activo } = producto;

  const imageUrl = fotos && fotos.length > 0 ? fotos[0] : PLACEHOLDER_IMAGE;
  const displayPrice = formatCurrency(precio, moneda);
  const displayCategories = categorias ? categorias.join(', ') : 'Sin categoría';
  const stockDisponible = stock > 0;

  // Caso 2: Producto encontrado
  return (
    <div className="producto-detail-container">
      <div className="producto-header">
        <h1 className="producto-nombre">{titulo}</h1>
        <div className="producto-categorias">{displayCategories}</div>
      </div>

      <div className="producto-content">
        <div className="producto-image-section">
          <img
            src={imageUrl}
            alt={titulo}
            className="producto-imagen-detalle"
          />
        </div>

        <div className="producto-info-section">
          <div className="producto-description">
            {/* Es buena idea tener un campo 'descripcion' en tus datos */}
            {descripcion || "Descripción detallada del producto no disponible."}
          </div>

          <div className="producto-price-section">
            <div className="producto-precio">{displayPrice}</div>
            <div className="price-details">Impuestos incluidos</div>
          </div>

          <div className="producto-stock-section">
            {stockDisponible ? (
              <div className="stock-disponible">Stock: {stock} unidades</div>
            ) : (
              <div className="stock-agotado">AGOTADO</div>
            )}
          </div>
        </div>
      </div>

      <div className="agregar-container">
        {stockDisponible ? (
          <>
            <ButtonGroup variant="outlined" aria-label="outlined button group">
              <Button onClick={decrementarCantidad} disabled={cantidad === 1}>-</Button>
              <Button disabled>{cantidad}</Button>
              <Button onClick={incrementarCantidad} disabled={cantidad === stock}>+</Button>
            </ButtonGroup>
            <button className="agregar-carrito-btn" onClick={agregarAlCarrito}>
              Agregar al carrito
            </button>
          </>
        ) : (
          <button className="agregar-carrito-btn" disabled>
            Sin Stock
          </button>
        )}
      </div>
    </div>
  );
};

export default ProductoDetailPage;