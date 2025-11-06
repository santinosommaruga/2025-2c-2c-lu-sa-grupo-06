import React, { useState } from 'react';
import { useEffect } from 'react';
import { obtenerCategorias } from '../../services/categoriasService.js';
import { Link } from 'react-router-dom';

import './Navbar.css'; 


const Navbar = () => {
    const [menuAbierto, setMenuAbierto] = useState(false);
    const [categorias, setCategorias] = useState([]);

    const toggleMenu = () => {
        setMenuAbierto(!menuAbierto);
    };

    const cargarCategorias = async () => {
        const categoriasCargadas = await obtenerCategorias();
        setCategorias(categoriasCargadas.data || []);
    }

    useEffect(() => {
        try {
            cargarCategorias();
        } catch (error) {
            console.error("Error al cargar categorías:", error);
        }
        }, [])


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
                    <li><Link to="/productos">TODOS LOS PRODUCTOS</Link></li>

                    
                    {categorias.map(categoria => (
                        <li key={categoria.id}>
                            <Link to={`/busqueda-productos?categoria=${categoria.nombre.toLowerCase()}`}>
                                {categoria.nombre}
                            </Link>
                        </li>
                    ))}

                </ul>
            </div>
        </nav>
    );
};

export default Navbar;