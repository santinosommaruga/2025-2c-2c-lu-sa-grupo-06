import React from "react";
import { Button, Card, TextField, Typography, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState, useRef } from "react";

import './checkout.css';
import { useCartContext } from "../../context/cartContext";

// Podriamos mover esta función a un archivo 'utils.js' e importarla ya que la usamos mucho
const formatCurrency = (amount, currencyCode) => {
  const isoCurrency = currencyCode === 'PESO_ARG' ? 'ARS' : currencyCode;
  try {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: isoCurrency,
    }).format(amount);
  } catch (error) {
    return `$${amount.toLocaleString('es-AR')}`;
  }
};


const Checkout = () => {
  const inicializarCampo = (requerido = true) => ({ valor: '', requerido });
  const navigate = useNavigate();

  const {carrito, limpiarCarrito} = useCartContext();

  const inicializarCampos = () => ({
    nombre: inicializarCampo(),
    apellido: inicializarCampo(),
    email: inicializarCampo(),
    telefono: inicializarCampo(),
    direccion: inicializarCampo(), // Ej: "Av. Santa Fe 1234"
    pisoDepto: inicializarCampo(false), // Ej: "Piso 5, Depto B"
    ciudad: inicializarCampo(),
    codigoPostal: inicializarCampo(),
  });

  const [campos, setCampos] = useState(inicializarCampos());
  const popupCompra = useRef(null);

  const camposCompletos = Object.values(campos)
    .filter(campo => campo.requerido)
    .every(campo => campo.valor.trim() !== '');

  const setValorDe = (campo) => (event) => {
    setCampos(prev => ({
      ...prev,
      [campo]: { ...prev[campo], valor: event.target.value }
    }));
  };

  const calcularTotal = () => {
    if (!carrito || carrito.length === 0) return 0;
    
    const total = carrito.reduce((acc, producto) => {
      return acc + (producto.precio * (producto.cantidad || 1));
    }, 0);
    
    // Asumimos que todos los productos tienen la misma moneda
    return formatCurrency(total, carrito[0].moneda || 'PESO_ARG');
  };

  const handleComprar = () => {
    if(popupCompra.current){
      popupCompra.current.showModal();
    }
    //alert('¡Compra realizada exitosamente!'); 
    limpiarCarrito();
    //navigate("/");
  };
  
  const handleCancelar = () => {
    // Navega a la página anterior
    navigate(-1);
  };

  return (
    <div className="main-root">
      <Card className="f-form-container" id="container-con-id">
        <Typography variant="h5" component="h3" gutterBottom>
          <p className="pseudoh1">Datos de Envío</p>
        </Typography>
        
        <div className="resumen-carrito">
          <Typography variant="h6" gutterBottom>Tu Pedido</Typography>
          {carrito.map((producto, index) => (
            <div key={index} className="resumen-item">
              <span>{producto.titulo} (x{producto.cantidad})</span>
              <span>{formatCurrency(producto.precio * producto.cantidad, producto.moneda)}</span>
            </div>
          ))}
          <Divider style={{ margin: '1rem 0' }} />
          <div className="resumen-total">
            <Typography variant="h6">Total:</Typography>
            <Typography variant="h6">{calcularTotal()}</Typography>
          </div>
        </div>
        
        <Divider style={{ margin: '2rem 0' }} />

        <p className="info">Ya casi estamos! Por favor, complete sus datos personales para finalizar la compra.</p>
        <form>
          <TextField
            placeholder="Nombre" 
            aria-label="Nombre"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.nombre.valor}
            onChange={setValorDe('nombre')}
            className="campo"
          />

          <TextField
            placeholder="Apellido"
            aria-label="Apellido"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.apellido.valor}
            onChange={setValorDe('apellido')}
            className="campo"
          />
          <TextField
            placeholder="Email"
            aria-label="Email de contacto"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="email"
            value={campos.email.valor}
            onChange={setValorDe('email')}
            className="campo"
          />
          <TextField
            placeholder="Teléfono"
            aria-label="Telefono de contacto"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="tel"
            value={campos.telefono.valor}
            onChange={setValorDe('telefono')}
            className="campo"
          />
          <TextField
            placeholder="Dirección (Calle y número)"
            aria-label="Tu direccion, con calle y numero incluidos"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            value={campos.direccion.valor}
            onChange={setValorDe('direccion')}
            className="campo"
          />
          <TextField
            placeholder="Piso / Departamento (Opcional)"
            aria-label="Piso y departamento, campo opcional"
            fullWidth
            margin="normal"
            value={campos.pisoDepto.valor}
            onChange={setValorDe('pisoDepto')}
            className="campo"
          />
          <TextField
            placeholder="Ciudad"
            aria-label="Ciudad"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.ciudad.valor}
            onChange={setValorDe('ciudad')}
            className="campo"
          />
          <TextField
            placeholder="Código Postal"
            aria-abel="Código Postal"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            value={campos.codigoPostal.valor}
            onChange={setValorDe('codigoPostal')}
            className="campo"
          />

          <div className="actions">
            <Button onClick={handleCancelar}>Cancelar</Button>
            <Button 
              variant="contained" 
              disabled={!camposCompletos || carrito.length === 0} // Deshabilitado si no hay items
              onClick={handleComprar}
            >
              Confirmar Compra
            </Button>
          </div>
        </form>
      </Card>

      <dialog className = "pop-up" ref={popupCompra}>
                <p>Compra realizada exitosamente</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>
    </div>
  );
};

export default Checkout;