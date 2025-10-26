import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import { obtenerProductoPorId } from '../../services/productosService.js';
import "./productDetailPage.css";
import { set } from 'mongoose';
import { Flex, Skeleton } from 'antd';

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

const conCantidad = (cantidad, producto) => ({ ...producto, cantidad });

const ProductoDetailPage = ({ carrito, actualizarCarrito }) => {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(0); 
  
  const obtenerProducto = async() =>{
    setCargando(true);
    const producto = await obtenerProductoPorId(id);
    setProducto(producto);
  }

  useEffect(() => {
    try{
      obtenerProducto(id);
    }catch(error){
      console.error("Error al obtener el producto:", error);
      setProducto(null);
    } finally{
      setCargando(false);
    }
    setImagenSeleccionada(0);
  }, [id])

  const [cantidad, setCantidad] = useState(1);

  useEffect(() => {
    setCantidad(1);
  }, [id, carrito]);
  
  const incrementarCantidad = () => {
    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }
  };
  
  const decrementarCantidad = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const agregarAlCarrito = () => {
    actualizarCarrito(conCantidad(cantidad, producto));
    navigate("/"); 
  };

  if (cargando) {
      return (
        <div>
          <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
            <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
          </Flex>
        </div>
      )
    }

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

  
  const { vendedor, nombreVendedor, titulo, descripcion, categorias, precio, moneda, stock, fotos, activo } = producto;

  const imageUrl = fotos && fotos.length > 0 ? fotos[imagenSeleccionada] : PLACEHOLDER_IMAGE;
  const displayPrice = formatCurrency(precio, moneda);
  const displayCategories = categorias ? categorias.join(', ') : 'Sin categoría';
  const stockDisponible = stock > 0;

  const modificarProducto = () => {
    navigate("/modificarProducto")
  }
 
  return (
    <div className="producto-detail-container">
      <div className="producto-header">
        <h1 className="producto-nombre">{titulo}</h1>
        <div className="producto-categorias">{displayCategories}</div>
      </div>

      <div className="producto-content">
        <div className="producto-image-section">
          <img src={imageUrl} alt={titulo} className="producto-imagen-detalle" /> 
          
            <div className="producto-thumbnails">
              {fotos && fotos.length > 1 && fotos.map((fotoUrl, index) => ( 
                <img key={index} src={fotoUrl} alt={`Thumbnail ${index + 1}`}
                     className={`thumbnail ${index === imagenSeleccionada ? 'active' : ''}`} 
                     onClick={() => setImagenSeleccionada(index)} />))} 
            </div>
        </div>

        <div className="producto-info-section">
          <div className="producto-description">
            {descripcion || "Descripción detallada del producto no disponible."}
          </div>

          <div className="producto-price-section">
            <div className="producto-precio">{displayPrice}</div>
            <div className="price-details">Impuestos incluidos</div>
          </div>          

          <div className="producto-stock-section">
            {stockDisponible ? (
              <></>
            ) : (
              <div className="stock-agotado">AGOTADO</div>
            )}
            {/* habria que incluir una validacion que aparezca esto si el vendedor del producto es el mismo del que accede */}
          </div>

          <div className="bm-producto"> 
              <button className="modificar-producto-btn" onClick={modificarProducto}>Modificar producto</button>
              <button className="eliminar-producto-btn">Eliminar producto</button>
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