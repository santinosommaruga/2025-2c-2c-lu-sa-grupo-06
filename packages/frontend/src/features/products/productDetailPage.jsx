import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate, Link } from "react-router-dom";
import { ButtonGroup, Button } from '@mui/material';
import { eliminarProducto, obtenerProductoPorId } from '../../services/productosService.js';
import { obtenerCategoriaPorId } from '../../services/categoriasService.js';
import "./productDetailPage.css";
import { set } from 'mongoose';
import { Flex, Skeleton } from 'antd';
import { useAuth } from '../../context/authContext';
import { useCartContext } from '../../context/cartContext.js';

const PLACEHOLDER_IMAGE = "/imagenes/noExiste.png";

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

const ProductoDetailPage = () => {
  const navigate = useNavigate();
  const { id } = useParams(); 

  const [producto, setProducto] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [imagenSeleccionada, setImagenSeleccionada] = useState(0); 
  const [categorias, setCategorias] = useState([]);
  const popupAdd = useRef(null);
  const popupDel = useRef(null);
  const popupAlt = useRef(null);
  const { user } = useAuth();

  const {carrito, actualizarCarrito} = useCartContext();

  const esPropietario = user?.id === producto?.vendedor;
  const esAdmin = user?.tipo === 'ADMIN';

  const obtenerProducto = async() =>{
    setCargando(true);
    const producto = await obtenerProductoPorId(id);
    setProducto(producto);
    return producto;
  }



useEffect(() => {
    const cargarDatosDelProducto = async () => {
        try {
            const productoObtenido = await obtenerProducto();
            if (!productoObtenido) {
                setCargando(false);
                return;
            }
            setProducto(productoObtenido);

            const ids = productoObtenido.categorias; 
            
            if (ids && ids.length > 0) {
                const promesas = ids.map(catId => obtenerCategoriaPorId(catId));
                const categoriasCompletas = await Promise.all(promesas);

                const nombresCategorias = categoriasCompletas
                    .filter(cat => cat && cat.data.nombre) 
                    .map(cat => cat.data.nombre); 

                setCategorias(nombresCategorias);
            }
            
        } catch (error) {
            console.error("Error al cargar datos del producto:", error);
            setProducto(null); 
        } finally {
            setCargando(false);
        }
    };

    cargarDatosDelProducto();

  }, [id]);

  
  const eliminarProductoConID = async (id) => {
    try {
      await eliminarProducto(id);
      if(popupDel.current){
        popupDel.current.showModal();
      }
      // alert("Producto eliminado correctamente");
      //navigate("/");
    } catch (error) {
      console.error("Error al eliminar el producto:", error);
      if(popupAlt.current){
        popupAlt.current.showModal();
      }
      //alert("Error al eliminar el producto");
    }
  };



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
    if (popupAdd.current) {
      popupAdd.current.showModal(); // muestro el pop up sin manipularlo del dom directamente
    }
    //navigate("/"); 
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

  
  const { vendedor, nombreVendedor, titulo, descripcion, categoriasIDS, precio, moneda, stock, fotos, activo } = producto;

  const imageUrl = fotos && fotos.length > 0 ? fotos[imagenSeleccionada] : PLACEHOLDER_IMAGE;
  const displayPrice = formatCurrency(precio, moneda);
  const displayCategories = categorias ? categorias.join(', ') : 'Sin categoría';
  const stockDisponible = stock > 0;
 
  return (
    <div className="producto-detail-container">
      <div className="producto-header">
        <h1 className="producto-nombre">{titulo}</h1>
        <div className="producto-categorias">{categorias.join(', ')}</div>
        {nombreVendedor && <div className="producto-vendedor">Vendido por: {nombreVendedor}</div>}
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
            <div className="price-line">
              <div className="producto-precio">{displayPrice}</div>
              {moneda && (
                <div className="producto-moneda">
                  {moneda === 'PESO_ARG' ? 'ARS' : moneda}
                </div>
              )}
            </div>
            <div className="price-details">Impuestos incluidos</div>
          </div>   

          <div className="producto-stock-section">
            {stockDisponible ? (
              <div className="stock-disponible">
                Stock disponible: <strong>{stock}</strong> {stock === 1 ? 'unidad' : 'unidades'}
              </div>
            ) : (
              <div className="stock-agotado">AGOTADO</div>
            )}
            {/* habria que incluir una validacion que aparezca esto si el vendedor del producto es el mismo del que accede */}
          </div>

          {(esPropietario || esAdmin) && (
          <div className="bm-producto"> 
              <Link to={`/modificarProducto/${id}`} className="modificar-producto-btn">Modificar producto</Link>
              <button className="eliminar-producto-btn" onClick={() => eliminarProductoConID(producto.id)}>Eliminar producto</button>
            </div>  
          )}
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
            
            <dialog className = "pop-up" ref={popupAdd}>
            <p>Agregado al carrito correctamente!</p>
            <form method="dialog">
            <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
            </form>
            </dialog>
            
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
            <dialog className = "pop-up" ref={popupDel}>
                <p>Producto eliminado correctamente!</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>

                <dialog className = "pop-up" ref={popupAlt}>
                <p>Error al eliminar el producto</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>
    </div>
      

  );
};

export default ProductoDetailPage;