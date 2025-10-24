import React, { useState, useEffect } from 'react';
import ProductoCard from '../../components/productoCard/productoCard'; 
import './productsPage.css'; 
import { obtenerProductos } from "../../services/productosService.js"; 
import { Flex, Skeleton, Pagination } from 'antd';
import { obtenerCategorias } from '../../services/categoriasService.js';

export default function ProductsPage() {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [productosCantidad, setProductosCantidad] = useState(0);
    const [paginaActual, setPaginaActual] = useState(1);
    const [categorias, setCategorias] = useState([]);

    const [filtrosSeleccionados, setFiltrosSeleccionados] = useState([]); 

    const cargarProductos = async (pagina, filtros) => {
        setCargando(true);
        try {
            const productosCargados = await obtenerProductos(pagina, filtros); 
            setProductos(productosCargados.data || []);
            setProductosCantidad(productosCargados.total || 0);
        } catch (error) {
            console.error("Error al cargar productos en ProductsPage:", error);
            setProductos([]);
        } finally {
            setCargando(false);
        }
    };

    const cargarCategorias = async () => {
        try {
            const categoriasCargadas = await obtenerCategorias();
            setCategorias(categoriasCargadas.data || []);
        } catch (error) {
             console.error("Error al cargar categorías en ProductsPage:", error);
        }
    }

    useEffect(() => {
        const filtrosParaBackend = {
            categoria: filtrosSeleccionados, 
        };
        
        cargarProductos(paginaActual, filtrosParaBackend);
        cargarCategorias();
    }, [paginaActual, filtrosSeleccionados]);

    
    const handleFiltroChange = (nombreCategoria) => {
        setPaginaActual(1);
        setFiltrosSeleccionados(prevFiltros => {
            if (prevFiltros.includes(nombreCategoria)) {
                return prevFiltros.filter(f => f !== nombreCategoria);
            } else {
                return [...prevFiltros, nombreCategoria];
            }
        });
    };
    
    const handlePageChange = (page) => {
        setPaginaActual(page);
    };


    if (cargando) {
        return (
            <div className="products-page-container">
                <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
                    <Skeleton active style={{ width: '100%', height: '500px' }} />
                </Flex>
            </div>
        );
    }
    
    return (
        <div className="products-page-container">
            <div className="content-layout">
                
                <aside className="filter-sidebar">
                    <h2>Filtros</h2>
                    <div className="filter-group">
                        <h3 className="filter-category-title">Categoría</h3>
                        
                        {categorias.map(categoria => (
                            <div key={categoria.id} className="filter-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={categoria.nombre}
                                        checked={filtrosSeleccionados.includes(categoria.nombre)}
                                        onChange={() => handleFiltroChange(categoria.nombre)}
                                    />
                                    {categoria.nombre}
                                </label>
                            </div>
                        ))}
                        
                        {categorias.length === 0 && (
                            <p>No hay categorías disponibles.</p>
                        )}
                    </div>
                </aside>

                
                <main className="products-main-area">
                    
                    {productos.length > 0 ? (
                        <>
                            <ProductoCard productos={productos} />
                            
                            <br/>
                            
                            <Pagination
                                align="center"
                                current={paginaActual}
                                total={productosCantidad} 
                                pageSize={10} 
                                onChange={handlePageChange}
                            />
                        </>
                    ) : (
                        <p className="no-results">
                            No se encontraron productos con los filtros seleccionados o en esta página.
                        </p>
                    )}
                </main>
            </div>
        </div>
    );
}