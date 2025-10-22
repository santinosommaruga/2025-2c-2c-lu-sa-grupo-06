//import SearchBar from "../../components/headers/Searchbar";
import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { obtenerProductos } from "../../services/productosService.js";
import { Flex, Skeleton } from 'antd';
import React, {useState, useEffect} from "react";
import ProductoCard from "../../components/productoCard/productoCard.jsx";
import './home.css'


const Home = ({filtro}) => {
    const [productos, setProductos] = useState([]);

    const cargarProductos = async () => {
      const productosCargados = await obtenerProductos(1); // Le digo que traiga los productos de la pagina 1
      setProductos(productosCargados.data)
    }

    // Para que cuando se monte el componente los cargue
    useEffect(() => {
      cargarProductos()
    }, [])

    let productosFiltrados = productos; // Por defecto son todos
    const filtroLowerCase = filtro ? filtro.toLowerCase().trim() : "";

    if (filtroLowerCase !== "") {
        productosFiltrados = productos.filter(producto =>
            (producto.categoria && producto.categoria.toLowerCase().includes(filtroLowerCase)) ||
            (producto.titulo && producto.titulo.toLowerCase().includes(filtroLowerCase))
        );
    }

    return (
      <>
        {!productos.length ?(
            <div>
              <Flex justify="center" gap="large" style={{ height: '100vh', paddingTop: '5rem' }}>
                <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
                <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
                <Skeleton.Image className="skeleton-image" active style={{ width: 250, height: 250 }} />
              </Flex>
            </div>
        ): ( productos.length !== productosFiltrados.length && filtro != null ? (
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
      </>
    )
};



export default Home; 
