import "./carouselItem.css";
import { Link } from "react-router-dom";   
import { useNavigate } from "react-router-dom";

import React from 'react';

// Constante para la imagen por defecto
const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/300x200.png?text=Sin+Imagen';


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

const CarouselItem = ({ producto }) => {
  const { 
    id, 
    //vendedor, 
    titulo, 
    //descripcion, 
    categorias, 
    precio, 
    moneda, 
    //stock, 
    fotos, 
    //activo 
  } = producto;

  const navigate = useNavigate();

  const imageUrl = fotos && fotos.length > 0 ? fotos[0] : PLACEHOLDER_IMAGE;
  const displayPrice = formatCurrency(precio, moneda);

  // EXTRAE LOS NOMBRES de las categorías populadas
  const displayCategories = categorias && categorias.length > 0 
    ? categorias.map(categoria => categoria.nombre).join(', ')
    : '';

      return (<>
    <div className="carousel-card">
      <div className="producto-card">
            <img src={imageUrl} alt={titulo} className="producto-image" onClick={() => navigate(`/producto/${id}`)}/>
        <div className="producto-info">
          <h3 className="producto-name">{titulo}</h3>
          
          {displayCategories && (
            <p className="producto-categories">{displayCategories}</p>
          )}

          <div className="producto-details">
            <span className="producto-price">{displayPrice}</span>
          </div>

          <div className="ver-detalles-container">
            <span className="ver-detalles">
              <Link to={`/producto/${id}`} className="link-no-style">
                Ver Detalles
              </Link>
            </span>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default CarouselItem;