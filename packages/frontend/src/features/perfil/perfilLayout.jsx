import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import './perfilLayout.css'; 

const PerfilLayout = () => {
    const location = useLocation();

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
                    
                </nav>

                
                <main className="perfil-main">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default PerfilLayout;