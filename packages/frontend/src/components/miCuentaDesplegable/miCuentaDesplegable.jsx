import React from 'react';
import { Link } from 'react-router-dom';
import { FaUser, FaHistory, FaSignOutAlt, FaTasks, FaBox } from 'react-icons/fa';
import './miCuentaDesplegable.css'; 
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';


const MiCuentaDesplegable = ({ visible, onClose }) => {

    const {user, logout} = useAuth();
    const isVendedor = user?.tipo === "VENDEDOR";

    const pathPedidos = isVendedor ? '/perfil/gestionar-pedidos' : '/perfil/historial-pedidos';
    const linkText = isVendedor ? 'Gestionar Pedidos' : 'Historial de Pedidos';
    const linkIcon = isVendedor ? <FaTasks /> : <FaHistory />;

    return (
        <div className={`mi-cuenta-desplegable ${visible ? 'open' : ''}`} onMouseLeave={onClose} aria-label='Menú desplegable del perfil'>
            <ul className="mi-cuenta-menu">
                <li onClick={onClose}>
                    <Link to="/perfil" aria-label='Mi cuenta'>
                        <FaUser/> Mi cuenta
                    </Link>
                </li>
                <li onClick={onClose}>
                    <Link to={pathPedidos}>
                        {linkIcon} {linkText}
                    </Link>
                </li>
                {isVendedor && (
                    <li onClick={onClose}>
                        <Link to="/perfil/mis-productos">
                            <FaBox /> Mis Productos
                        </Link>
                    </li>
                )}
                <li className="divider"></li>
                <li onClick={() => { onClose(); logout();}}>
                    <Link to="/"> 
                        <FaSignOutAlt/> Salir 
                    </Link>
                </li>
            </ul>
        </div>
    );
};

export default MiCuentaDesplegable;