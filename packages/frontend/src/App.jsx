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
import PedidosPage from "./features/perfil/pedidosPage/pedidosPage.jsx";
import ModificarProducto from "./features/modificarProducto/modificarProducto.jsx"
import RutaProtegida from "./components/rutaProtegida/rutaProtegida.jsx";
import DetallePedidoPage from "./features/perfil/detallePedidoPage/detallePedidoPage.jsx";
import { useAuth } from "./context/authContext";
import { is } from "zod/locales";
import { CartProvider, useCartContext } from "./context/cartContext.js";


function App() {
  const [filtroBusqueda, setFiltroBusqueda] = useState('');
  const [mostrarNotificaciones, setMostrarNotificaciones] = useState(false);
  const[numNotificacionesNoLeidas, setNumNotificacionesNoLeidas] = useState(0);
  const [mostrarMiCuenta, setMostrarMiCuenta] = useState(false);
  const { isAuthenticated, user } = useAuth();
  const { carrito, 
          mostrarCarrito, 
          actualizarCarrito, 
          limpiarCarrito
        } = useCartContext();



  return (
    <>
      <NotificacionesDesplegable
        visible={mostrarNotificaciones}
        onClose={()=> setMostrarNotificaciones(false)}
        onUpdateBadge={setNumNotificacionesNoLeidas}
        />
    <Routes>
      <Route path="/" element={<Layout onNotificacionesClick={()=> setMostrarNotificaciones(true)}
                                       numNotificacionesNoLeidas={numNotificacionesNoLeidas}
                                       estaLogueado={isAuthenticated} 
                                       mostrarMiCuenta={mostrarMiCuenta}
                                       onMiCuentaOpen={()=> setMostrarMiCuenta(true)}
                                       onMiCuentaClose={()=> setMostrarMiCuenta(false)}/>} >
        <Route index element={<Home/>}/>
        <Route path="/productos" element={<Home/>}/>
        <Route path="/busqueda-productos" element={<ProductsPage/>}/>
        <Route path="/producto/:id" element={<ProductDetail/>} />
        <Route path="/checkout" element={<Checkout/>} />
        <Route path="/post" element={ <RutaProtegida user={user} rolesPermitidos={['VENDEDOR']}>
                                      <Post />
                                      </RutaProtegida> } />
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/modificarProducto/:id" element ={<RutaProtegida user={user} rolesPermitidos={['VENDEDOR']}>
                                                       <ModificarProducto />
                                                       </RutaProtegida>} />
         <Route path="/perfil" element={<PerfilLayout/>}>
            <Route index element={<DatosPersonalesPage />} />
            <Route path="historial-pedidos" element={<PedidosPage />}/>
            <Route path="gestionar-pedidos" element={<PedidosPage />}/>
            <Route path="historial-pedidos/:idPedido" element={<DetallePedidoPage />} />
            <Route path="mis-productos" element={<ProductsPage />} />
      </Route> 
      </Route>     
    </Routes>
    </>
  );
}


export default App;