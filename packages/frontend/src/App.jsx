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

function App() {
  const [filtroBusqueda, setFiltroBusqueda] = useState('');
  const [carrito, setCarrito] = useState([]);

  const actualizarCarrito = (productoAAgregar) => {
    setCarrito([...carrito, productoAAgregar]);
  }

  const limpiarCarrito = () => {
    setCarrito([]);
  };

  return (
    <Routes>
      <Route path="/" element={<Layout onSearch={setFiltroBusqueda} />} >
        <Route index element={<Home filtro={filtroBusqueda} />}/>
        <Route path="/productos/:id" element={<ProductDetail carrito={carrito} actualizarCarrito={actualizarCarrito} />} />
        <Route path="/checkout" element={<Checkout carrito={carrito} limpiarCarrito={limpiarCarrito} />} />
        <Route path="/post" element={<Post/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/productosFiltrados" element={<ProductsPage filtro={filtroBusqueda} />}/>
      </Route>
    </Routes>
  );
}

export default App;