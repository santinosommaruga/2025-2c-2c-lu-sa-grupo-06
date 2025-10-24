//import SearchBar from "../../components/headers/Searchbar";
import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { obtenerProductos } from "../../services/productosService.js";
import { Flex, Skeleton, Pagination } from 'antd';
import React, {useState, useEffect} from "react";
import ProductoCard from "../../components/productoCard/productoCard.jsx";
import './home.css'
import { useParams } from "react-router-dom";
import { fi } from "zod/locales";


const Home = ({filtro}) => {
    const { categoria } = useParams();
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const [productosCantidad, setProductosCantidad] = useState(0);

    const cargarProductos = async (paginaActual, filtros) => {
      setCargando(true);
      const productosCargados = await obtenerProductos(paginaActual, filtros);
      setProductos(productosCargados.data || []);
      setProductosCantidad(productosCargados.total || 0 ); //Obtengo la cantidad de productos que hay en la bdd
    }

    // Para que cuando se monte el componente los cargue
    useEffect(() => {
      try {
        const filtrosParaBackend = {
            search: filtro ? filtro.toLowerCase().trim() : null,
            categoria: categoria // 'categoria' ya viene de useParams
        };
        if (paginaActual !== 1) {
             setPaginaActual(1);
        }
        cargarProductos(paginaActual, filtrosParaBackend);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
      finally {
        setCargando(false);
      }
    }, [paginaActual, filtro, categoria]); // Vuelve a cargar los productos si cambia la página actual o el filtro o la categoría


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
      <>
        {productos.length > 0 ? (
          <>
            {!filtro && !categoria && (
              <div>
                <ProductoCarousel productos={productos} />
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
