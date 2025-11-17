import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './perfilLayout.css'; 
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';

const PerfilLayout = () => {
    const location = useLocation();
    const { logout, user } = useAuth();
    const navigate = useNavigate();

    const isVendedor = user?.tipo === "VENDEDOR";

    //Según el tipo de usuario, van a variar los titulos y la ruta 
    const rutaPedidos = isVendedor ? '/perfil/gestionar-pedidos' : '/perfil/historial-pedidos';
    const titulo = isVendedor ? "Gestionar Pedidos" : "Historial de Pedidos"

    const isLinkActive = (path) => location.pathname.includes(path)

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <div className="perfil-container">
            <h1 className="perfil-titulo">Mi Cuenta</h1>
            <div className="perfil-contenido">
                
                <nav className="perfil-sidebar" role= "navigation" aria-label='Menú principal de mi cuenta'>
                    <Link 
                        to="/perfil" 
                        className={`perfil-link ${location.pathname === '/perfil' ? 'active' : ''}`}
                        aria-label='Tus datos personales'
                    >
                        Mis Datos Personales
                    </Link>
                    <Link 
                        to={rutaPedidos}
                        className={`perfil-link ${isLinkActive(rutaPedidos) ? 'active' : ''}`}
                    >
                       {titulo}
                    </Link>

                    {isVendedor && (
                        <Link 
                            to="/perfil/mis-productos"
                            className={`perfil-link ${isLinkActive('/perfil/mis-productos') ? 'active' : ''}`}
                        >
                            Mis Productos
                        </Link>    
                    )}

                    <button 
                        onClick={handleLogout} 
                        className="perfil-logout-btn"
                        aria-label="Cerrar sesión"
                    >
                        Cerrar Sesión
                    </button>
                    
                </nav>

                
                <main className="perfil-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default PerfilLayout;