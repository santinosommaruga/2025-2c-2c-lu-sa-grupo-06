import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './perfilLayout.css'; 

const PerfilLayout = () => {
    const location = useLocation();

    return (
        <div className="perfil-container">
            <h1 className="perfil-titulo">Mi Cuenta</h1>
            <div className="perfil-contenido">
                
                {/* Menú de Navegación Lateral (Dashboard) */}
                <nav className="perfil-sidebar">
                    <Link 
                        to="/perfil" 
                        className={`perfil-link ${location.pathname === '/perfil' ? 'active' : ''}`}
                    >
                        Mis Datos Personales
                    </Link>
                    <Link 
                        to="/perfil/historial-pedidos" 
                        className={`perfil-link ${location.pathname.includes('/historial-pedidos') ? 'active' : ''}`}
                    >
                        Historial de Pedidos
                    </Link>
                    
                </nav>

                {/* Área de Contenido de la Sub-página */}
                <main className="perfil-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default PerfilLayout;