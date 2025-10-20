
import React, { useState } from "react"; 
import { Routes, Route } from 'react-router-dom';
import Layout from './features/layout/layout.jsx'; 
import Home from './features/home/home.jsx';
//import ProductDetail from './features/products/ProductDetail.jsx'; 

function App() {
  const [filtroBusqueda, setFiltroBusqueda] = useState('');

  return (
    <Routes>
      <Route 
        path="/" 
        element={<Layout onSearch={setFiltroBusqueda} />} 
      >
        
        <Route 
          index 
          element={<Home filtro={filtroBusqueda} />} 
        />
        
        {/*<Route path="/productos/:id" element={<ProductDetail />} /> */}
        
      </Route>
    </Routes>
  );
}

export default App;