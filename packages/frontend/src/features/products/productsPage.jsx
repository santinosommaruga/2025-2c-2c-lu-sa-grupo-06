import React, { useState, useEffect} from 'react';
import ProductoCard from '../../components/productoCard/productoCard'; 
import './productsPage.css'; 
import { obtenerProductos, getProductsSlowly } from "../../services/productosService.js"; 
import { Flex, Skeleton, Pagination } from 'antd';
import { obtenerCategorias } from '../../services/categoriasService.js';
import { Link, useParams, useNavigate, useSearchParams, useLocation } from "react-router-dom";
import { FaArrowRight } from 'react-icons/fa';
import { useCartContext } from '../../context/cartContext.js';
import { useAuth } from '../../context/authContext.js';

export default function ProductsPage() {
    const [productos, setProductos] = useState([]);
    const [cargandoCategorias, setCargandoCategorias] = useState(true);
    const [cargandoProductos, setCargandoProductos] = useState(true);
    const [productosCantidad, setProductosCantidad] = useState(0);
    const [paginaActual, setPaginaActual] = useState(1);
    const [categorias, setCategorias] = useState([]);
    const [filtroMinPrice, setFiltroMinPrice] = useState(0);
    const [filtroMaxPrice, setFiltroMaxPrice] = useState(0);

    const {carrito} = useCartContext();
    const { user } = useAuth();
    const location = useLocation();
    
    const [searchParams] = useSearchParams();
    const search  = searchParams.get('search');
    const orden  = searchParams.get('orden');
    const maxPrice = searchParams.get('max_price');
    const minPrice = searchParams.get('min_price');
    const navigate = useNavigate();
    
    
    const [filtrosSeleccionados, setFiltrosSeleccionados] = useState([]); 

    const tiposDeOrdenes = ["precio_asc", "precio_desc", "ventas_desc"];
    const otrosFiltros = ["max_price", "min_price"];

    const esPagMisProductos = location.pathname.includes('/perfil/mis-productos');
    const isVendedor = user?.tipo === "VENDEDOR";

    const cargarProductos = async (pagina, filtros) => {
        setCargandoProductos(true);
        try {
            const productosCargados = await obtenerProductos(pagina, filtros); 
            const productosTardan = await getProductsSlowly(productosCargados); 
            setProductos(productosTardan.data || []);
            setProductosCantidad(productosTardan.total || 0);
        } catch (error) {
            console.error("Error al cargar productos en ProductsPage:", error);
            setProductos([]);
        } finally {
            setCargandoProductos(false);
        }
    };

    const cargarCategorias = async () => {
        setCargandoCategorias(true);
        try {
            const categoriasCargadas = await obtenerCategorias();
            setCategorias(categoriasCargadas.data || []);
        } catch (error) {
             console.error("Error al cargar categorías en ProductsPage:", error);
        } finally {
            setCargandoCategorias(false);
        }
    }


    // Se activa cuando se carga la pagina y se traen las categorias del back
    useEffect(() => {
        cargarCategorias();
    }, []);


    
    useEffect(() => {
        const categoriasEnQuery = searchParams.getAll('categoria'); 
        const ordenQuery = searchParams.get('orden');
        const maxPriceQuery = searchParams.get('max_price');
        const minPriceQuery = searchParams.get('min_price');
        const searchbarValue  = searchParams.get('search');

        setFiltrosSeleccionados(categoriasEnQuery); 

        const vendedor = carrito && carrito.length > 0 ? carrito[0].vendedor : undefined;

        

        const filtrosParaBackend = {
            categoria: categoriasEnQuery, // <-- Pasamos el array
            orden: ordenQuery || undefined,
            maxPrice: maxPriceQuery || undefined,
            minPrice: minPriceQuery || undefined,
            search: searchbarValue || undefined,
            vendedor: vendedor || undefined
        };

        // para la pag mis productos reutilizo esta feature, entonces acá "fuerzo" a que el vendedor logueado sea parte del filtro
        if(esPagMisProductos && isVendedor){
            filtrosParaBackend.vendedor = user.id;
        }


        cargarProductos(paginaActual, filtrosParaBackend);
        
    }, [paginaActual, searchParams, user, esPagMisProductos, isVendedor]);




    const handleCategoriaChange = (nombreCategoria) => {
        // 1. Clonamos los searchParams actuales
        const newSearchParams = new URLSearchParams(searchParams);
        
        // 2. Obtenemos todas las categorías que YA están en la URL
        const categoriasActuales = newSearchParams.getAll('categoria');
        const categoriaMinusculas = nombreCategoria.toLowerCase();

        if (categoriasActuales.includes(categoriaMinusculas)) {
            newSearchParams.delete('categoria');
            categoriasActuales
                .filter(c => c !== categoriaMinusculas)
                .forEach(c => newSearchParams.append('categoria', c));
        } else {
            newSearchParams.append('categoria', categoriaMinusculas);
        }
        setPaginaActual(1); 
        navigate(`/busqueda-productos?${newSearchParams.toString()}`);
    };
    
    
    const handleOrdenChange = (tipoOrden) => {
        const isCurrentlySelected = orden && orden.toLowerCase() === tipoOrden.toLowerCase();
        
        const newSearchParams = new URLSearchParams(searchParams);

        if (isCurrentlySelected) {
            newSearchParams.delete('orden');
        } else {
            newSearchParams.set('orden', tipoOrden.toLowerCase());
        }

        setPaginaActual(1);

        navigate(`/busqueda-productos?${newSearchParams.toString()}`);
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

            navigate(`/busqueda-productos?${newSearchParams.toString()}`);

            setPaginaActual(1);

    };


    if (cargandoProductos || cargandoCategorias) {
        return (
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

              {!esPagMisProductos && ( 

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
                                        checked={filtrosSeleccionados.includes(categoria.nombre.toLowerCase())}
                                        onChange={() => handleCategoriaChange(categoria.nombre)}
                                        aria-checked={filtrosSeleccionados.includes(categoria.nombre.toLowerCase())}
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
                        
                            <div key={"max_price"} className="filter-item" style={{ display: 'flex', alignItems: 'center' }}>
                                <label>
                                    Precio máximo:
                                    <input
                                        type="number"
                                        placeholder="Máx."
                                        value={filtroMaxPrice || ''}
                                        onChange={(e) => setFiltroMaxPrice(e.target.value)}
                                        style={{ width: '80px', marginLeft: '5px' }}
                                        aria-label="Filtrar por precio máximo"
                                    />
                                </label>
                                <FaArrowRight
                                    onClick={() => handleOtrosFiltrosChange(filtroMaxPrice, "max_price")}
                                    style={{
                                    marginLeft: '5px',
                                    cursor: 'pointer',
                                    color: '#007bff',
                                    fontSize: '16px'
                                    }}
                                    title="Aplicar filtro"
                                />

                            </div>

                            <div key={"min_price"} className="filter-item" style={{ display: 'flex', alignItems: 'center' }}>
                                <label>
                                    Precio minimo:
                                    <input
                                        type="number"
                                        placeholder="Min."
                                        value={filtroMinPrice || ''}
                                        onChange={(e) => setFiltroMinPrice(e.target.value)}
                                        style={{ width: '80px', marginLeft: '5px' }}
                                        aria-label="Filtrar por precio mínimo"
                                    />
                                </label>
                                <FaArrowRight
                                    onClick={() => handleOtrosFiltrosChange(filtroMinPrice, "min_price")}
                                    style={{
                                    marginLeft: '5px',
                                    cursor: 'pointer',
                                    color: '#007bff',
                                    fontSize: '16px'
                                    }}
                                    title="Aplicar filtro"
                                />
                            </div>
                    </div>
                </aside>
              )}

                
                <main className="products-main-area">

                    {esPagMisProductos && (
                        <h2 className="products-mis-productos-title">Mis Productos</h2>
                    )}

                    {productos.length > 0 ? (
                        <>
                            <ProductoCard
                             productos={productos}
                             mostrarTitulo={!esPagMisProductos}
                            />
                            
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