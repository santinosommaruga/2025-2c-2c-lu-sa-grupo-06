import React from 'react';
import './Header.css'; 
import foto from './fotoPrincipal2.png';
import { FaUser, FaShoppingCart, FaBell, FaPlus } from 'react-icons/fa';
import Searchbar from './Searchbar.jsx';
import { Link } from "react-router-dom";
import { useLocation } from "react-router";
import MiCuentaDesplegable from '../miCuentaDesplegable/miCuentaDesplegable.jsx';
import { useAuth } from '../../context/authContext';
import { useCartContext } from '../../context/cartContext.js';


const Header = ({
    onNotificacionesClick,
    numNotificacionesNoLeidas = 0, 
    estaLogueado,
    mostrarMiCuenta,
    onMiCuentaOpen,
    onMiCuentaClose
    }) => {
    const {mostrarCarrito,carrito} = useCartContext();
    const location = useLocation(); 
    const pathsToHide = ['/login', '/signup']; 
    const hideSearchbar = pathsToHide.includes(location.pathname);
    const cantidadTotal = carrito.reduce((acc, item) => acc + (item.cantidad || 1), 0);

    const { user } = useAuth();
    
    const esPropietario = user?.tipo === 'VENDEDOR';
    const esAdmin = user?.tipo === 'ADMIN';
    
    return (
        <>
        <header className="site-header">
            <div className="top-bar">
                <div className="container">
                    <div className="top-bar-left" aria-hidden="true">
                        <Link to="/">
                            <img src={foto} alt="Imagen Logo Tienda Sol" />
                        </Link>
                        <p className="main-title">Tienda Sol</p>
                    </div>
                    

                    { !hideSearchbar ? <div className="top-bar-center">
                        <Searchbar />
                    </div> : <></> }
                    

                    <div className="top-bar-right">
                        <a href="#"><i className="fa-solid fa-store"></i> Sucursales</a>
                        <a href="#"><i className="fa-regular fa-circle-question"></i> Contáctanos</a>
                        {(esPropietario || esAdmin) && (
                        <div className="nuevo" title="Publica un producto" aria-label='Publica un producto'>
                            <Link to ="/post"><FaPlus></FaPlus></Link>
                        </div>
                        )}
                        <div className="notificaciones" title="Notificaciones" aria-label= "Tus notificaciones" onClick={onNotificacionesClick}>
                            <a href="#"><FaBell/></a>
                                {numNotificacionesNoLeidas > 0 && 
                                    <span className="badge">{numNotificacionesNoLeidas}</span>
                                }
                            
                        </div>
                        <div className="carrito" title="Mi carrito" aria-label='Tu carrito' onClick={mostrarCarrito}>
                            <a href="#"><FaShoppingCart/></a>
                            {cantidadTotal > 0 && <span className="badge">{cantidadTotal}</span>}
                        </div>
                        <div className="usuario" 
                             onMouseEnter={onMiCuentaOpen}
                             onMouseLeave={onMiCuentaClose}
                             title={estaLogueado ? "Mi Cuenta" : "Iniciar sesión"} 
                             aria-label='Tu perfil'>

                            <Link to ={estaLogueado ? "/perfil" : "/login"} className='icon-link'><FaUser/></Link>
                               { /*se renderiza el desplegable si está visible sólo si el usuario está logueado */}
                            {estaLogueado &&(<MiCuentaDesplegable visible={mostrarMiCuenta} onClose={onMiCuentaClose}/>)}
                        </div>
                    </div>
                </div>
            </div>

        </header>
        </>
    );
};

export default Header;