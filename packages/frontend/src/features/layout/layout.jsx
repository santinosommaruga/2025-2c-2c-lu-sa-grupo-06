import React from "react";
import { Outlet, useLocation } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";

const Layout = ({onSearch}) => {
  const location = useLocation(); 
  const pathsToHide = ['/login', '/signup']; 
  const hideNavbar = pathsToHide.includes(location.pathname);
  if(hideNavbar){
    return(
        <>
          <Header onSearch={onSearch}></Header>
          {}
          <Outlet />
        </>
    )
  } else{
      return(
          <>
            <Header onSearch={onSearch}></Header>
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