//import SearchBar from "../../components/headers/Searchbar";
import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { obtenerProductos, getProductsSlowly } from "../../services/productosService.js";
import { Flex, Skeleton, Pagination } from 'antd';
import React, {useState, useEffect} from "react";
import ProductoCard from "../../components/productoCard/productoCard.jsx";
import './home.css'
import { useParams } from "react-router-dom";


const Home = ({carrito, filtro}) => {
    const { categoria } = useParams();
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const [productosCantidad, setProductosCantidad] = useState(0);
    const [mostrarCarousel, setMostrarCarousel] = useState(true);

    const cargarProductos = async (paginaActual, filtros) => {
      const vendedor = carrito && carrito.length > 0 ? carrito[0].vendedor : undefined;

      filtros = {
          ...filtros,
          vendedor: vendedor || undefined
      }
      console.log("FIltros", filtros);
      setCargando(true); 
      try {
      const productosCargados = await obtenerProductos(paginaActual, filtros);
      const productosTardan = await getProductsSlowly(productosCargados); 
      setProductos(productosTardan.data || []);
      setProductosCantidad(productosTardan.total || 0 ); //Obtengo la cantidad de productos que hay en la bdd
      } catch (error) {
        console.error("Error al cargar productos:", error);
      } finally {
        setCargando(false);
      }
   }


    const handlePageChange = (page) => {
      
      setMostrarCarousel(page === 1); // Setea 'true' solo si page es 1, 'false' para cualquier otra pagina
      setPaginaActual(page);
    }


    useEffect(() => {
      const filtrosParaBackend = {
          search: filtro ? filtro.toLowerCase().trim() : null,
          categoria: categoria
      };
      cargarProductos(paginaActual, filtrosParaBackend);
    }, [paginaActual, filtro, categoria]); // Vuelve a cargar si CUALQUIERA de estos cambia.


    useEffect(() => {
        setPaginaActual(1); 
        setMostrarCarousel(true); // Vuelve a mostrarlo al resetear
    }, [filtro, categoria]);   // Si cambia el filtro o la categoría, volvemos a la página 1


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
      <>
        {productos.length > 0 ? (
          <>
            {!filtro && !categoria && mostrarCarousel && (
              <div>
                <ProductoCarousel productos={productos.slice(0, 5)} /> {/* 0 es el indice donde empieza y 5 es el limite */}
              </div>
            )}
            
            <div>
              <ProductoCard productos={productos} />
            </div>
          </>
        ) : (
          <div className="no-products-message">
            <p>No se encontraron productos para tu búsqueda.</p>
          </div>
        )}

        <br/>
        <Pagination
          align="center"
          current={paginaActual}
          total={productosCantidad}
          pageSize={10} 
          onChange={handlePageChange}
        />
      </>
    )
};



export default Home; 
