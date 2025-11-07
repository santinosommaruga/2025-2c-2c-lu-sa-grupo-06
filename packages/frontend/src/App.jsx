import React, { useState } from "react"; 
import { Routes, Route } from 'react-router-dom';
import { useEffect } from "react";
import Layout from './features/layout/layout.jsx'; 
import Home from './features/home/home.jsx';
import ProductDetail from './features/products/productDetailPage.jsx'; 
import Checkout from './features/checkout/checkout.jsx';
import Login from "./features/login/login.jsx";
import SignUp from "./components/formularios/formularioSignUp.jsx";
import ProductsPage from "./features/products/productsPage.jsx";
import Post from "./features/post/post.jsx";
import CarritoDesplegable from "./components/carritoDesplegable/carritoDesplegable.jsx";
import NotificacionesDesplegable from "./components/notificacionesDesplegable/notificacionesDesplegable.jsx";
import PerfilLayout from "./features/perfil/perfilLayout.jsx";
import DatosPersonalesPage from "./features/perfil/datosPersonalesPage/datosPersonalesPage.jsx";
import HistorialPedidosPage from "./features/perfil/historialPedidosPage/historialPedidosPage.jsx";
import ModificarProducto from "./features/modificarProducto/modificarProducto.jsx"
//import DetallePedidoPage from "./features/perfil/detallePedidoPage/detallePedidoPage.jsx";
import DetallePedidoPage from "./features/perfil/detallePedidoPage/detallePedidoPage.jsx";
import { useAuth } from "./context/authContext";
import { is } from "zod/locales";


const obtenerCarritoInicial = () => {
  const guardado = localStorage.getItem('carrito-compras');
  if (guardado) {
    try {
      return JSON.parse(guardado); // Si hay algo guardado, lo parseamos (convertimos de texto a array)
    } catch (e) {
      console.error("Error al parsear el carrito de localStorage", e);
      return [];  // Si hay un error, empezamos de cero
    }
  }
  return [];   // Si no hay nada guardado, empezamos de cero
};


function App() {
  const [filtroBusqueda, setFiltroBusqueda] = useState('');
  const [carrito, setCarrito] = useState(obtenerCarritoInicial);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);
  const [mostrarNotificaciones, setMostrarNotificaciones] = useState(false);
  const[numNotificacionesNoLeidas, setNumNotificacionesNoLeidas] = useState(0);
  const [mostrarMiCuenta, setMostrarMiCuenta] = useState(false);
  const { isAuthenticated, user } = useAuth();


  const actualizarCarrito = (productoAAgregar) => {
    const productoExistente = carrito.find(p => p.id === productoAAgregar.id);

    if (productoExistente) {    // Si existe, actualizamos la cantidad para que no agregue otro igual
      setCarrito(carrito.map(p => 
        p.id === productoAAgregar.id
          ? { ...p, cantidad: p.cantidad + productoAAgregar.cantidad } 
          : p
      ));
    } else {
      setCarrito([...carrito, productoAAgregar]); // Si es un producto nuevo, lo agregamos al array
    }
  }

  const limpiarCarrito = () => {
    setCarrito([]);
  };

  useEffect(() => {
    const carritoJSON = JSON.stringify(carrito); // Convertimos el array del carrito a un string JSON
    localStorage.setItem('carrito-compras', carritoJSON);    // Guardamos ese string en localStorage
  }, [carrito]); 


  return (
    <>

      <NotificacionesDesplegable
        visible={mostrarNotificaciones}
        onClose={()=> setMostrarNotificaciones(false)}
        onUpdateBadge={setNumNotificacionesNoLeidas}
      />
    <Routes>
      <Route path="/" element={<Layout onSearch={setFiltroBusqueda} 
                                      carrito={carrito} 
                                      onCarritoClick={() => setMostrarCarrito(true)}
                                      onNotificacionesClick={()=> setMostrarNotificaciones(true)}
                                      numNotificacionesNoLeidas={numNotificacionesNoLeidas}
                                      carritoVisible={mostrarCarrito}
                                      onCarritoClose={() => setMostrarCarrito(false)}
                                      limpiarCarrito={limpiarCarrito}
                                      setCarrito={setCarrito}
                                      estaLogueado={isAuthenticated} 
                                      mostrarMiCuenta={mostrarMiCuenta}
                                      onMiCuentaOpen={()=> setMostrarMiCuenta(true)}
                                      onMiCuentaClose={()=> setMostrarMiCuenta(false)}/>} >
        <Route index element={<Home carrito={carrito} filtro={filtroBusqueda} />}/>
        <Route path="/productos" element={<Home carrito={carrito} filtro={filtroBusqueda} />}/>
        <Route path="/busqueda-productos" element={<ProductsPage carrito={carrito} filtro={filtroBusqueda} />}/>
        <Route path="/producto/:id" element={<ProductDetail carrito={carrito} actualizarCarrito={actualizarCarrito} />} />
        <Route path="/checkout" element={<Checkout carrito={carrito} limpiarCarrito={limpiarCarrito} />} />
        <Route path="/post" element={<Post/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/modificarProducto/:id" element ={<ModificarProducto/>}/>
         <Route path="/perfil" element={<PerfilLayout/>}>
            <Route index element={<DatosPersonalesPage />} />
            <Route path="historial-pedidos" element={<HistorialPedidosPage />}/>
            <Route path="historial-pedidos/:idPedido" element={<DetallePedidoPage />} />
      </Route> 
      </Route>     
    </Routes>
    </>
  );
}


export default App;