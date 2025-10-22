
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import { BrowserRouter } from 'react-router-dom'; // <--- 1. Importa el Router
import Footer from './components/footer/footer';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <br/>
      <br/>
      <Footer></Footer> {/* no se si va acá realmente */}
    </BrowserRouter>
  </React.StrictMode>
);