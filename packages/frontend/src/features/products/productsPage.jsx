import React, { useState } from 'react';
import ProductoCard from '../../components/productoCard/productoCard.jsx'; 
import './productsPage.css';

const mockProductos = [
    { id: 1, nombre: "Producto A", precio: 100, categoria: "Electrónica" },
    { id: 2, nombre: "Producto B", precio: 250, categoria: "Libros" },
    { id: 3, nombre: "Producto C", precio: 50, categoria: "Ropa" },
    { id: 4, nombre: "Producto D", precio: 150, categoria: "Electrónica" },
    { id: 5, nombre: "Producto E", precio: 300, categoria: "Hogar" },
    { id: 6, nombre: "Producto F", precio: 75, categoria: "Libros" },
    { id: 7, nombre: "Producto G", precio: 120, categoria: "Ropa" },
    { id: 8, nombre: "Producto H", precio: 400, categoria: "Electrónica" },
    { id: 9, nombre: "Producto I", precio: 90, categoria: "Hogar" },
    { id: 10, nombre: "Producto J", precio: 180, categoria: "Libros" },
    { id: 11, nombre: "Producto K", precio: 60, categoria: "Ropa" },
    { id: 12, nombre: "Producto L", precio: 350, categoria: "Electrónica" },
];

export default function ProductsPage() {
    const [productos, setProductos] = useState(mockProductos);
    const [filtroCategoria, setFiltroCategoria] = useState(null);

    const productosFiltrados = filtroCategoria
        ? productos.filter(p => p.categoria === filtroCategoria)
        : productos;

    const categorias = [...new Set(mockProductos.map(p => p.categoria))];

    return (
        <div className="products-page-container">
            <h1 className="page-title">Filtrado de Productos</h1>

            <div className="content-layout">
                <aside className="filter-sidebar">
                    <h2>Filtros</h2>
                    <div className="filter-group">
                        <h3>Categoría</h3>
                        <button
                            onClick={() => setFiltroCategoria(null)}
                            className={!filtroCategoria ? 'active-filter' : ''}
                        >
                            Todas
                        </button>
                        {categorias.map(categoria => (
                            <button
                                key={categoria}
                                onClick={() => setFiltroCategoria(categoria)}
                                className={filtroCategoria === categoria ? 'active-filter' : ''}
                            >
                                {categoria}
                            </button>
                        ))}
                    </div>
                </aside>

                <main className="products-main-area">
                    <ProductoCard productos={productosFiltrados} />
                </main>
            </div>
        </div>
    );
}