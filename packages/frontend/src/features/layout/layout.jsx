import React from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";

const Layout = ({onSearch, carrito, onCarritoClick, onNotificacionesClick, numNotificacionesNoLeidas}) => {
  const location = useLocation(); 
  const pathsToHide = ['/login', '/signup']; 
  const hideNavbar = pathsToHide.includes(location.pathname);

  const headerProps = {
    onSearch,
    carrito,
    onCarritoClick,
    onNotificacionesClick,
    numNotificacionesNoLeidas
  }
  if(hideNavbar){
    return(
        <>
          <Header {...headerProps}></Header>
          {}
          <Outlet />
        </>
    )
  } else{
      return(
          <>
            <Header {...headerProps}></Header>
            <Navbar />
            {}
            <Outlet />
          </>
      )
  }
  
}

export default Layout;
