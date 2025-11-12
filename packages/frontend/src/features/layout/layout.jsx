import React from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";
import Footer from "../../components/footer/footer.jsx";
import CarritoDesplegable from "../../components/carritoDesplegable/carritoDesplegable.jsx";
import './layout.css';
import { useCartContext } from "../../context/cartContext.js";

//parametros originales onSearch, carrito1, onCarritoClick, carritoVisible, onCarritoClose, limpiarCarrito, setCarrito,onNotificacionesClick, numNotificacionesNoLeidas, estaLogueado, mostrarMiCuenta, onMiCuentaOpen, onMiCuentaClose
const Layout = ({onSearch, onNotificacionesClick, numNotificacionesNoLeidas, estaLogueado, mostrarMiCuenta, onMiCuentaOpen, onMiCuentaClose}) => {
  const location = useLocation(); 
  const pathsToHide = ['/login', '/signup', '/busqueda-productos']; 
  const hideNavbar = pathsToHide.includes(location.pathname);
  const {carrito, 
         mostrarCarrito,
         esconderCarrito,
         open,
         limpiarCarrito
  } = useCartContext();


  const headerProps = {
    onSearch,
    onNotificacionesClick,
    numNotificacionesNoLeidas,
    estaLogueado,
    mostrarMiCuenta,
    onMiCuentaOpen,
    onMiCuentaClose
  }
 

    return(
        <>
        <div className="app-container">
        
        <CarritoDesplegable/>

        <Header {...headerProps} />
        
        {!hideNavbar && <Navbar />}

        <div className="app-content" >
          <Outlet />
        </div>
        <br />
        <br />
        <Footer />

      </div>
      </>
    );
  }


export default Layout;
