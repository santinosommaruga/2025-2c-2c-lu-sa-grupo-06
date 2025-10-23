import React, { useState } from "react"; 
import { Routes, Route } from 'react-router-dom';
import Layout from './features/layout/layout.jsx'; 
import Home from './features/home/home.jsx';
import ProductDetail from './features/products/productDetailPage.jsx'; 
import Checkout from './features/checkout/checkout.jsx';
import Login from "./features/login/login.jsx";
import SignUp from "./components/formularios/formularioSignUp.jsx";
import ProductsPage from "./features/products/productsPage.jsx";
import Post from "./features/post/post.jsx";
import CarritoDesplegable from "./components/carritoDesplegable/carritoDesplegable.jsx";

function App() {
  const [filtroBusqueda, setFiltroBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);
  const [mostrarCarrito, setMostrarCarrito] = useState(false);

  const actualizarCarrito = (productoAAgregar) => {
    setCarrito([...carrito, productoAAgregar]);
  }

  const limpiarCarrito = () => {
    setCarrito([]);
  };

  return (
    <>
    
      <CarritoDesplegable
        visible={mostrarCarrito}
        onClose={() => setMostrarCarrito(false)}
        carrito={carrito}
        limpiarCarrito={limpiarCarrito}
      />
    <Routes>
      <Route path="/" element={<Layout onSearch={setFiltroBusqueda} 
                                      carrito={carrito} 
                                      onCarritoClick={() => setMostrarCarrito(true)}/>} >
        <Route index element={<Home filtro={filtroBusqueda} />}/>
        <Route path="/productos/:id" element={<ProductDetail carrito={carrito} actualizarCarrito={actualizarCarrito} />} />
        <Route path="/checkout" element={<Checkout carrito={carrito} limpiarCarrito={limpiarCarrito} />} />
        <Route path="/post" element={<Post/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/productosFiltrados" element={<ProductsPage filtro={filtroBusqueda} />}/>
      </Route>
    </Routes>
    </>
  );
}

export default App;