import React from 'react';
import './Header.css'; 
import foto from './fotoPrincipal2.png';
import { FaUser, FaShoppingCart } from 'react-icons/fa';
import Searchbar from './Searchbar.jsx';
import { Link } from "react-router-dom";

const Header = ({ onSearch }) => {
    return (
        <>
        <header className="site-header">
            <div className="top-bar">
                <div className="container">
                    <div className="top-bar-left">
                        <Link to="/">
                            <img src={foto} alt="Imagen Logo Tienda Sol" />
                        </Link>
                    </div>

                    <div className="top-bar-center">
                        <Searchbar filtrarProductos={onSearch} />
                    </div>

                    <div className="top-bar-right">
                        <a href="#"><i className="fa-solid fa-store"></i> Sucursales</a>
                        <a href="#"><i className="fa-regular fa-circle-question"></i> Contáctanos</a>
                        <div className="carrito">
                            <a href="#"><FaShoppingCart/></a>
                        </div>
                        <div className="usuario">
                            <Link to ="/login"><FaUser/></Link>
                        </div>
                    </div>
                </div>
            </div>

    <nav className="main-nav">
        <div className="container">
            <ul className="nav-links">
                <li className="has-dropdown">
                    <a href="#">HOMBRE</a>
                    <ul className="submenu">
                        <li><a href="#">Remeras</a></li>
                        <li><a href="#">Camisas</a></li>
                        <li><a href="#">Pantalones</a></li>
                        <li><a href="#">Jeans</a></li>
                        <li><a href="#">Calzado</a></li>
                    </ul>
                </li>
                <li className="has-dropdown">
                    <a href="#">MUJER</a>
                    <ul className="submenu">
                        <li><a href="#">Blusas</a></li>
                        <li><a href="#">Vestidos</a></li>
                        <li><a href="#">Faldas</a></li>
                        <li><a href="#">Pantalones</a></li>
                        <li><a href="#">Calzado</a></li>
                    </ul>
                </li>
                 <li className="has-dropdown">
                    <a href="#">NIÑOS</a>
                    <ul className="submenu">
                        <li><a href="#">Remeras</a></li>
                        <li><a href="#">Pantalones</a></li>
                        <li><a href="#">Buzos</a></li>
                        <li><a href="#">Calzado</a></li>
                    </ul>
                </li>
                <li><a href="#">ACCESORIOS</a></li>
                <li><a href="#">SALE</a></li>
            </ul>
        </div>
    </nav>
</header>
</>
    );
};

export default Header;