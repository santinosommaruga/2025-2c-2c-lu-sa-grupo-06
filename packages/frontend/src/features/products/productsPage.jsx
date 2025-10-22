import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { obtenerProductos } from "../../services/productosService.js";
import { Flex, Skeleton, Pagination } from 'antd';
import React, {useState, useEffect} from "react";
import ProductoCard from "../../components/productoCard/productoCard.jsx";
import './productsPage.css'

const FiltroMenu = () => {
  return (
    <div className="filter-sidebar">
      <h3>Filtrar Resultados</h3>
      <div className="filter-group">
        <h4>Condición</h4>
        <label><input type="checkbox" /> Nuevo</label>
        <label><input type="checkbox" /> Usado</label>
      </div>
      <div className="filter-group">
        <h4>Categorías</h4>
        <label><input type="checkbox" /> Ropa</label>
        <label><input type="checkbox" /> Electrónica</label>
        <label><input type="checkbox" /> Libros</label>
      </div>
    </div>
  );
};


const ProductsPage = ({filtro}) => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const [productosCantidad, setProductosCantidad] = useState(0);

    const cargarProductos = async () => {
      setCargando(true);
      try {
        const productosCargados = await obtenerProductos(paginaActual);
        setProductos(productosCargados.data);
        setProductosCantidad(productosCargados.total); 
      } catch (error) {
        console.error("Error al cargar productos:", error);
        setProductos([]);
        setProductosCantidad(0);
      } finally {
        
        setCargando(false);
      }
    }

    useEffect(() => {
      cargarProductos();
    }, [paginaActual]) 
     
    let productosFiltrados = productos; 
    const filtroLowerCase = filtro ? filtro.toLowerCase().trim() : "";

    if (filtroLowerCase !== "") {
        productosFiltrados = productos.filter(producto =>
            (producto.categoria && producto.categoria.toLowerCase().includes(filtroLowerCase)) ||
            (producto.titulo && producto.titulo.toLowerCase().includes(filtroLowerCase))
        );
    }
    
    const handlePageChange = (page) => {
      setPaginaActual(page);
    }


    if (cargando) {
      return (
        <div>
          <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
            <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
            <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
            <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
          </Flex>
        </div>
      )
    }


    return (

      <div className="products-layout"> 
        <FiltroMenu /> 
        <div className="products-content-area">
        
          {/* Caso: No hay resultados de búsqueda */}
          {productosFiltrados.length === 0 && filtroLowerCase !== "" && (
              <div className="no-results-message">
                  <h2>No encontramos resultados para "{filtro}"</h2>
                  <p>Prueba con otra palabra clave o revisa la ortografía.</p>
              </div>
          )}

          
          {productosFiltrados.length > 0 && (
            
            <ProductoCard productos={productosFiltrados} />
          )}

          <br/>
          
          {filtroLowerCase === "" && productosCantidad > 0 && (
            <Pagination
              align="center"
              current={paginaActual}
              total={productosCantidad}
              pageSize={10}
              onChange={handlePageChange}
            />
          )}
        </div>
      </div>
    )
};


export default ProductsPage;
