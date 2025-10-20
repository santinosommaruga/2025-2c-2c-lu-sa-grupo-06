
import React, { useState } from "react"; 
import { Routes, Route } from 'react-router-dom';
import Layout from './features/layout/layout.jsx'; 
import Home from './features/home/home.jsx';
import ProductDetail from './features/products/productDetailPage.jsx'; 
import Checkout from './features/checkout/checkout.jsx';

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
      </Route>
    </Routes>
  );
}

export default App;