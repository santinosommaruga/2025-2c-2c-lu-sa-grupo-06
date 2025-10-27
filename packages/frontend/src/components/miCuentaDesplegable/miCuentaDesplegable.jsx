import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaHistory, FaSignOutAlt } from 'react-icons/fa';
import './miCuentaDesplegable.css'; 

const MiCuentaDesplegable = ({ visible, onClose }) => {
    return (
        <div className={`mi-cuenta-desplegable ${visible ? 'open' : ''}`} onMouseLeave={onClose} aria-label='Menú desplegable del perfil'>
            <ul className="mi-cuenta-menu">
                <li onClick={onClose}>
                    <Link to="/perfil" aria-label='Mi cuenta'>
                        <FaUser/> Mi cuenta
                    </Link>
                </li>
                <li onClick={onClose}>
                    <Link to="/perfil/historial-pedidos" aria-label='Historial de pedidos'>
                        <FaHistory/> Historial de pedidos
                    </Link>
                </li>
                <li className="divider"></li>
                <li onClick={() => { onClose(); /* Lógica de logout acá */ }}>
                    {/* Enlace para cerrar sesión (simulación), todavía falta implementarlo creo */}
                    <Link to="/"> 
                        <FaSignOutAlt/> Salir 
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default MiCuentaDesplegable;