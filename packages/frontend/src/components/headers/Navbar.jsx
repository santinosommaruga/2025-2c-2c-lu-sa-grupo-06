import React, { useState } from 'react';


import './Navbar.css'; 

const Navbar = () => {
    const [menuAbierto, setMenuAbierto] = useState(false);

    const toggleMenu = () => {
        setMenuAbierto(!menuAbierto);
    };

    return (
        <nav className="main-nav">
            <div className="container">
                <button 
                    className={`menu-toggle-btn ${menuAbierto ? 'is-active' : ''}`} 
                    onClick={toggleMenu}
                    aria-label="Abrir menú"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>

                <ul className={`nav-links ${menuAbierto ? 'is-open' : ''}`}>
                    <li className="has-dropdown">
                        <a href="#">ROPA</a>
                        <ul className="submenu">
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
                            <li className="has-dropdown">
                                <a href="#">ACCESORIOS</a>
                                <ul className="submenu">
                                    <li><a href="#">Gorra</a></li>
                                    <li><a href="#">Pulseras</a></li>
                                    <li><a href="#">Anteojos</a></li>
                                    <li><a href="#">Otros</a></li>
                                </ul>
                            </li>
                        </ul>
                    </li>
                    <li><a href="#">ELECTRONICA</a></li>

                </ul>
            </div>
        </nav>
    );
};

export default Navbar;