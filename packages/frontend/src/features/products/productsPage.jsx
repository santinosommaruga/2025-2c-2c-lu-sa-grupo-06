import React, { useState, useEffect} from 'react';
import ProductoCard from '../../components/productoCard/productoCard'; 
import './productsPage.css'; 
import { obtenerProductos } from "../../services/productosService.js"; 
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
    const { categoria } = useParams();
    const navigate = useNavigate();

    const [filtrosSeleccionados, setFiltrosSeleccionados] = useState([]); 

    const tiposDeOrdenes = ["precio_asc", "precio_desc", "ventas_desc"];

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


    // Se activa cuando se carga la pagina y se traen las categorias del back
    useEffect(() => {
        cargarCategorias();
    }, []);

    // Se activa cuando se modifica la variable categoria. Se verifica que sea una de las categorias que traemos del back
    // y luego setea la variable filtrosSeleccionados con la categoria que se selecciono
    useEffect(() => { //EFFECT 2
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
        /*
        if (orden){
            if(tiposDeOrdenes.includes(orden)){
                setFiltrosSeleccionados(filtrosSeleccionados.concat(orden))
            }
        }
        */
    }, [categoria, categorias, orden]); // <-- Se ejecuta cuando 'categoria' (URL) o 'categorias' (fetch) cambian

    
    useEffect(() => {
        if (categoria && categorias.length === 0) {
            return; // Espera a que las categorías carguen y el Effect 2 se dispare
        }

        const filtrosParaBackend = {
            categoria: filtrosSeleccionados, 
            orden: orden || undefined
        };
        
        cargarProductos(paginaActual, filtrosParaBackend);
        
    }, [paginaActual, filtrosSeleccionados, categoria, categorias, orden]);



    const handleCategoriaChange = (nombreCategoria) => {
        const isDeselecting = categoria && categoria.toLowerCase() === nombreCategoria.toLowerCase();

        if (isDeselecting) {
            navigate('/productos'); 
        } else {
            const categoriaMinuscula = nombreCategoria.toLowerCase();
            navigate(`/productosFiltrados/${categoriaMinuscula}`);
        }
    };
    
    /*
    const handleOrdenChange = (tipoOrden) => {
        const isDeselecting = orden && orden.toLowerCase() === tipoOrden.toLowerCase();

        if(isDeselecting){

            if(categoria){
                const categoriaMinuscula = categoria.toLowerCase();
                navigate(`/productosFiltrados/${categoriaMinuscula}`);
            } else{
                navigate('/productos'); 
            }

        } else{

            if(categoria){
                const categoriaMinuscula = categoria.toLowerCase();
                const ordenMinuscula = tipoOrden.toLowerCase();
                navigate(`/productosFiltrados/${categoriaMinuscula}?orden=${ordenMinuscula}`);
            } else{
                const ordenMinuscula = tipoOrden.toLowerCase();
                navigate(`/productos?orden=${ordenMinuscula}`); 
            }

        }

    }
    */
    const handleOrdenChange = (tipoOrden) => {
        const isCurrentlySelected = orden && orden.toLowerCase() === tipoOrden.toLowerCase();
        
        // Determina la ruta base para mantener el filtro de categoría si existe
        const baseRuta = categoria 
            ? `/productosFiltrados/${categoria}` 
            : '/productos';

        if (isCurrentlySelected) {
            // DESELECCIONAR: Navega a la ruta base sin el query parameter (?orden=...)
            navigate(baseRuta);
        } else {
            // SELECCIONAR/CAMBIAR: Navega a la ruta base con el nuevo query parameter
            navigate(`${baseRuta}?orden=${tipoOrden.toLowerCase()}`); 
        }

        setPaginaActual(1); // Reiniciar página al cambiar orden
    }
    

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
                                        onChange={() => handleCategoriaChange(categoria.nombre)}
                                    />
                                    {categoria.nombre}
                                </label>
                            </div>
                        ))}
                        <h3 className="filter-category-title">Ordenar por</h3>
                            <div key={"precio_asc"} className="filter-item">
                                <label>
                                    <input
                                        type="checkbox"
                                        value={tiposDeOrdenes[0]}
                                        checked={orden === "precio_asc"}
                                        onChange={() => handleOrdenChange("precio_asc")}
                    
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
                    
                                    />Mas vendidos
                                </label>
                            </div>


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