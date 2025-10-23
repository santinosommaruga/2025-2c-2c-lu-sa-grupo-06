import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import { productos } from '../../mockdata/productos.js'; //mock de productos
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

// Función helper para añadir la cantidad seleccionada al objeto producto
const conCantidad = (cantidad, producto) => ({ ...producto, cantidad });

const ProductoDetailPage = ({ carrito, actualizarCarrito }) => {
  const navigate = useNavigate();
  const { id } = useParams(); // Obtenemos el id del producto desde la URL, QUEDO VIEJO, deberiamos sacarlo y obtenerlo desde el back
  
  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(0); // Nos sirve para saber que imagen selecciona el usuario
  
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

  // Estado para la cantidad, por defecto 1
  const [cantidad, setCantidad] = useState(1);

  // Resetea la cantidad a 1 si el producto cambia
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

  if (cargando) {
      return (
        <div>
          <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
            <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
          </Flex>
        </div>
      )
    }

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

  const imageUrl = fotos && fotos.length > 0 ? fotos[imagenSeleccionada] : PLACEHOLDER_IMAGE;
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
          <img src={imageUrl} alt={titulo} className="producto-imagen-detalle" /> 
          {/* Contenedor de las imagenes chicas de abajo */}
            <div className="producto-thumbnails">
              {fotos && fotos.length > 1 && fotos.map((fotoUrl, index) => ( // Hay mas de 1 foto para mostrar??
                <img key={index} src={fotoUrl} alt={`Thumbnail ${index + 1}`}
                     className={`thumbnail ${index === imagenSeleccionada ? 'active' : ''}`} // Resalta la imagen seleccionada
                     onClick={() => setImagenSeleccionada(index)} />))} {/*Cuando el usuario clickee la imagen pequeña que quiere ver => esa pasa a ser la nueva imagen "grande"*/}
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