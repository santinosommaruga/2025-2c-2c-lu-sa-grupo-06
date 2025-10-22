//import SearchBar from "../../components/headers/Searchbar";
import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { obtenerProductos } from "../../services/productosService.js";
import { Flex, Skeleton, Pagination } from 'antd';
import React, {useState, useEffect} from "react";
import ProductoCard from "../../components/productoCard/productoCard.jsx";
import './home.css'


const Home = ({filtro}) => {
    const [productos, setProductos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [paginaActual, setPaginaActual] = useState(1);
    const [productosCantidad, setProductosCantidad] = useState(0);

    const cargarProductos = async () => {
      setCargando(true);
      const productosCargados = await obtenerProductos(paginaActual);
      setProductos(productosCargados.data);
      setProductosCantidad(productosCargados.total); //Obtengo la cantidad de productos que hay en la bdd
    }

    // Para que cuando se monte el componente los cargue
    useEffect(() => {
      try {
        cargarProductos(paginaActual);
      } catch (error) {
        console.error("Error al cargar productos:", error);
      }
      finally {
        setCargando(false);
      }
    }, [paginaActual])

    const handlePageChange = (page) => {
      setPaginaActual(page);
    }

    let productosFiltrados = productos; // Por defecto son todos
    const filtroLowerCase = filtro ? filtro.toLowerCase().trim() : "";

    if (filtroLowerCase !== "") {
        productosFiltrados = productos.filter(producto =>
            (producto.categoria && producto.categoria.toLowerCase().includes(filtroLowerCase)) ||
            (producto.titulo && producto.titulo.toLowerCase().includes(filtroLowerCase))
        );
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
      {( productos.length !== productosFiltrados.length && filtro != null ? (
        <div>
          <ProductoCard productos={productosFiltrados} />
        </div>
      ): (
        <>
          <div>
            <ProductoCarousel productos={productosFiltrados} />
          </div>
          <div>
            <ProductoCard productos={productosFiltrados} />
          </div>
        </>
      ))}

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
