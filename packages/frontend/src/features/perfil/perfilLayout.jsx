import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './perfilLayout.css'; 
import { useAuth } from '../../context/authContext';
import { useNavigate } from 'react-router-dom';

const PerfilLayout = () => {
    const location = useLocation();
    const { logout } = useAuth();
    const navigate = useNavigate();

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
                        to="/perfil/historial-pedidos" 
                        className={`perfil-link ${location.pathname.includes('/historial-pedidos') ? 'active' : ''}`}
                        aria-label='Tu historial de pedidos'
                    >
                        Historial de Pedidos
                    </Link>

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