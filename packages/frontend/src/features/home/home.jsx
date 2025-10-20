//import SearchBar from "../../components/headers/Searchbar";
import ProductoCarousel from "../../components/productoCarousel/productoCarousel.jsx";
import { getProductsSlowly } from "../../services/productosService.js";
import {Spinner} from "react-bootstrap";
import React, {useState, useEffect} from "react";
import './home.css'


const Home = ({filtro}) => {
    const [productos, setProductos] = useState([]);

    const cargarProductos = async () => {
      const productosCargados = await getProductsSlowly();
      setProductos(productosCargados)
    }

    // Para que cuando se monte el componente los cargue
    useEffect(() => {
      cargarProductos()
    }, [])

    let productosFiltrados = productos; // Por defecto, son todos
    const filtroLowerCase = filtro ? filtro.toLowerCase().trim() : "";

    if (filtroLowerCase !== "") {
        productosFiltrados = productos.filter(producto =>
            (producto.categoria && producto.categoria.toLowerCase().includes(filtroLowerCase)) ||
            (producto.titulo && producto.titulo.toLowerCase().includes(filtroLowerCase))
        );
    }

    return (
      <>
        {!productos.length ? 
            <div className="spinner">
              <Spinner style={{color: 'black'}}/>
            </div> 
            :
            <div>
              <ProductoCarousel productos={productosFiltrados} />
            </div>
        }
      </>
    )
};

export default Home; 
