import React, { useState, useEffect} from 'react';
import ProductoCard from '../../components/productoCard/productoCard'; 
import './productsPage.css'; 
import { obtenerProductos, getProductsSlowly } from "../../services/productosService.js"; 
import { Flex, Skeleton, Pagination } from 'antd';
import { obtenerCategorias } from '../../services/categoriasService.js';
import { Link, useParams, useNavigate, useSearchParams } from "react-router-dom";

export default function ProductsPage( ) {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [productosCantidad, setProductosCantidad] = useState(0);
    const [paginaActual, setPaginaActual] = useState(1);
    const [categorias, setCategorias] = useState([]);

    
    const [searchParams] = useSearchParams();
    const orden  = searchParams.get('orden');
    const maxPrice = searchParams.get('max_price');
    const minPrice = searchParams.get('min_price');
    const { categoria } = useParams();
    const navigate = useNavigate();
    
    
    const [filtrosSeleccionados, setFiltrosSeleccionados] = useState([]); 

    const tiposDeOrdenes = ["precio_asc", "precio_desc", "ventas_desc"];
    const otrosFiltros = ["max_price", "min_price"];

    const cargarProductos = async (pagina, filtros) => {
        setCargando(true);
        try {
            const productosCargados = await obtenerProductos(pagina, filtros); 
            const productosTardan = await getProductsSlowly(productosCargados); 
            setProductos(productosTardan.data || []);
            setProductosCantidad(productosTardan.total || 0);
        } catch (error) {
            console.error("Error al cargar productos en ProductsPage:", error);
            setProductos([]);
        } finally {
            setCargando(false);
        }
    };

    const cargarCategorias = async () => {
        setCargando(true);
        try {
            const categoriasCargadas = await obtenerCategorias();
            setCategorias(categoriasCargadas.data || []);
        } catch (error) {
             console.error("Error al cargar categorías en ProductsPage:", error);
        } finally {
            setCargando(false);
        }
    }


    // Se activa cuando se carga la pagina y se traen las categorias del back
    useEffect(() => {
        cargarCategorias();
    }, []);

    // Se activa cuando se modifica la variable categoria. Se verifica que sea una de las categorias que traemos del back
    // y luego setea la variable filtrosSeleccionados con la categoria que se selecciono
    useEffect(() => {
        // Solo actúa si tenemos una categoría en la URL y la lista de categorías ya cargó
        if (categoria && categorias.length > 0) {
            const categoriaEncontrada = categorias.find(c => c.nombre.toLowerCase() === categoria.toLowerCase());
            
            if (categoriaEncontrada) {
                if (!filtrosSeleccionados.includes(categoriaEncontrada.nombre)) {
                    setPaginaActual(1); 
                    setFiltrosSeleccionados([categoriaEncontrada.nombre]);
                }
            } else {
                setFiltrosSeleccionados([]);
            }
        }
        
    }, [categoria, categorias, orden]);

    
    useEffect(() => {
        if (categoria && categorias.length === 0) {
            return; // Espera a que las categorías carguen y el Effect 2 se dispare
        }

        const filtrosParaBackend = {
            categoria: filtrosSeleccionados, 
            orden: orden || undefined,
            maxPrice: maxPrice || undefined,
            minPrice: minPrice || undefined
        };
        
        cargarProductos(paginaActual, filtrosParaBackend);
        
    }, [paginaActual, filtrosSeleccionados, categoria, categorias, orden, maxPrice, minPrice]);




    const handleCategoriaChange = (nombreCategoria) => {
        const isDeselecting = categoria && categoria.toLowerCase() === nombreCategoria.toLowerCase();

        if (isDeselecting) {
            navigate('/productos'); 
        } else {
            const categoriaMinuscula = nombreCategoria.toLowerCase();
            navigate(`/productosFiltrados/${categoriaMinuscula}`);
        }
    };
    
    const handleOrdenChange = (tipoOrden) => {
        const isCurrentlySelected = orden && orden.toLowerCase() === tipoOrden.toLowerCase();
        
        const baseRuta = categoria 
            ? `/productosFiltrados/${categoria}` 
            : '/productos';

        if (isCurrentlySelected) {
            navigate(baseRuta);
        } else {
            navigate(`${baseRuta}?orden=${tipoOrden.toLowerCase()}`); 
        }

        setPaginaActual(1);
    }
    

    const handlePageChange = (page) => {
        setPaginaActual(page);
    };

    const handleOtrosFiltrosChange = (value, filterName) => {

            const newSearchParams = new URLSearchParams(searchParams);

            if (value && value > 0) {
                newSearchParams.set(filterName, value);
            } else {
                newSearchParams.delete(filterName);
            }

            const baseRuta = categoria 
                ? `/productosFiltrados/${categoria}` 
                : '/productos';
            
            navigate(`${baseRuta}?${newSearchParams.toString()}`);
            
            setPaginaActual(1); 

        
    };


    if (cargando) {
        return (
            /*<div className="products-page-container">
                <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
                    <Skeleton active style={{ width: '100%', height: '500px' }} />
                </Flex>
            </div>*/
            <div>
                <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
                    <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
                    <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
                    <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
                </Flex>
            </div>
        );
    }
    
    return (
        <div className="products-page-container" aria-label="Listado de productos">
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
                                        onChange={() => handleCategoriaChange(categoria.nombre)}
                                        aria-checked={filtrosSeleccionados.includes(categoria.nombre)}
                                        aria-label={`Filtrar por categoría ${categoria.nombre}`}
                                    />
                                    {categoria.nombre}
                                </label>
                            </div>
                        ))}
                        
                        {categorias.length === 0 && (
                            <p>No hay categorías disponibles.</p>
                        )}

                        <h3 className="filter-category-title">Ordenar por</h3>
                            <div key={"precio_asc"} className="filter-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={tiposDeOrdenes[0]}
                                        checked={orden === "precio_asc"}
                                        onChange={() => handleOrdenChange("precio_asc")}
                                        aria-checked={orden === "precio_asc"}
                                        aria-label="Ordenar por menor precio"
                                    />Menor precio
                                </label>
                            </div>
                            
                            <div key={"precio_desc"} className="filter-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={tiposDeOrdenes[1]}
                                        checked={orden === "precio_desc"}
                                        onChange={() => handleOrdenChange("precio_desc")}
                                        aria-checked={orden === "precio_desc"}
                                        aria-label="Ordenar por mayor precio"
                                    />Mayor precio
                                </label>
                            </div>
                            
                            <div key={"ventas_desc"} className="filter-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={tiposDeOrdenes[2]}
                                        checked={orden === "ventas_desc"}
                                        onChange={() => handleOrdenChange("ventas_desc")}
                                        aria-checked={orden === "ventas_desc"}
                                        aria-label="Ordenar por mas vendidos"
                                    />Mas vendidos
                                </label>
                            </div>
                        <h3 className="filter-category-title">Otros filtros</h3>
                        
                            <div key={"max_price"} className="filter-item">
                                <label>
                                    Precio máximo:
                                    <input
                                        type="number"
                                        placeholder="Máx."
                                        value={maxPrice || ''}
                                        onChange={(e) => handleOtrosFiltrosChange(e.target.value, "max_price")}
                                        style={{ width: '80px', marginLeft: '5px' }}
                                        aria-label="Filtrar por precio máximo"
                                    />
                                </label>
                            </div>

                            <div key={"min_price"} className="filter-item">
                                <label>
                                    Precio minimo:
                                    <input
                                        type="number"
                                        placeholder="Min."
                                        value={minPrice || ''}
                                        onChange={(e) => handleOtrosFiltrosChange(e.target.value, "min_price")}
                                        style={{ width: '80px', marginLeft: '5px' }}
                                        aria-label="Filtrar por precio mínimo"
                                    />
                                </label>
                            </div>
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
                                aria-label="Paginación de productos"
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