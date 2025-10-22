import React from "react";
import { Outlet } from "react-router";
import Header from "../../components/headers/Header.jsx";
import Navbar from "../../components/headers/Navbar.jsx";

const Layout = ({onSearch}) => {
    return(
        <>
          <Header onSearch={onSearch}></Header>
          <Navbar />
          {/*<Navbar carrito={carrito}></Navbar>*/}
          <Outlet />
        </>
    )
}

export default Layout;