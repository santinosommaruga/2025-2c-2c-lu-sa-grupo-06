import React from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";

const Layout = ({onSearch, carrito, onCarritoClick}) => {
  const location = useLocation(); 
  const pathsToHide = ['/login', '/signup']; 
  const hideNavbar = pathsToHide.includes(location.pathname);
  if(hideNavbar){
    return(
        <>
          <Header onSearch={onSearch} carrito={carrito} onCarritoClick={onCarritoClick}></Header>
          {}
          <Outlet />
        </>
    )
  } else{
      return(
          <>
            <Header onSearch={onSearch} carrito={carrito} onCarritoClick={onCarritoClick}></Header>
            <Navbar />
            {}
            <Outlet />
          </>
      )
  }
  
}

export default Layout;


/*

*/