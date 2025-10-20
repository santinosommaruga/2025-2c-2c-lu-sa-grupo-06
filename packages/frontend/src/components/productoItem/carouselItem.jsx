import "./carouselItem.css";
import { Link } from "react-router-dom";   

import React from 'react';

// Constante para la imagen por defecto
const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x200.png?text=Sin+Imagen';

/**
 * Formatea la moneda. Asume "ARS" para "PESO_ARG".
 */
const formatCurrency = (amount, currencyCode) => {
  // El estándar ISO 4217 para Peso Argentino es "ARS"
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

const CarouselItem = ({ producto }) => {
  // Destructuramos el producto para un acceso más limpio
  // y para manejar valores por defecto fácilmente.
  const {
    id,
    titulo,
    precio,
    moneda,
    stock,
    fotos,
    categorias,
  } = producto;

  // Usamos la primera foto del array, o una imagen placeholder si no hay fotos.
  const imageUrl = fotos && fotos.length > 0 ? fotos[0] : PLACEHOLDER_IMAGE;

  // Formateamos el precio
  const displayPrice = formatCurrency(precio, moneda);

  // Unimos las categorías para mostrarlas
  const displayCategories = categorias ? categorias.join(', ') : '';

  return (
    // El 'key' debe ir en el elemento que itera (ej: .map), no aquí.
    <div className="carousel-card">
      <div className="producto-card">
          <img
          src={imageUrl}
          alt={titulo}
          className="producto-image"
          />
        <div className="producto-info">
          <h3 className="producto-name">{titulo}</h3>
          
          {/* Reemplazamos ubicacion por categorías */}
          {displayCategories && (
            <p className="producto-categories">{displayCategories}</p>
          )}

          <div className="producto-details">
            {/* Reemplazamos puntaje por stock */}
            <span className="producto-stock">Stock: {stock}</span>
            
            {/* Usamos el precio formateado. Quitamos "desde" y "/noche" 
                ya que es una tienda de ropa. */}
            <span className="producto-price">{displayPrice}</span>
          </div>

          <div className="ver-detalles-container">
            <span className="ver-detalles">
              <Link to={`/productos/${id}`} className="link-no-style">
                Ver Detalles
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};


export default CarouselItem;