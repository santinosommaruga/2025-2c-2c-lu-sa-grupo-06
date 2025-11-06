import React from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";
import Footer from "../../components/footer/footer.jsx";
import CarritoDesplegable from "../../components/carritoDesplegable/carritoDesplegable.jsx";
import './layout.css';


const Layout = ({onSearch, carrito, onCarritoClick, carritoVisible, onCarritoClose, limpiarCarrito, setCarrito,onNotificacionesClick, numNotificacionesNoLeidas, estaLogueado, mostrarMiCuenta, onMiCuentaOpen, onMiCuentaClose}) => {
  const location = useLocation(); 
  const pathsToHide = ['/login', '/signup', '/busqueda-productos']; 
  const hideNavbar = pathsToHide.includes(location.pathname);

  const headerProps = {
    onSearch,
    carrito,
    onCarritoClick,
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
        
        <CarritoDesplegable
          visible={carritoVisible}
          onClose={onCarritoClose}
          carrito={carrito}
          limpiarCarrito={limpiarCarrito}
          setCarrito={setCarrito}
        />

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
