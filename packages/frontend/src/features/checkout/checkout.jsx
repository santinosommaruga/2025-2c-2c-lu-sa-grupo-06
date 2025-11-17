import React from "react";
import { Button, Card, TextField, Typography, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { crearPedido } from "../../services/pedidosService";
import { obtenerPerfilUsuario } from "../../services/usuariosService";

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

  const {carrito, limpiarCarrito, precioTotalProductos, ponerFacheroMoneda, calcularCotizaciones, pasarCarritoADolares,pasarCarritoAReales, setMoneda} = useCartContext();


  const inicializarCampos = () => ({
    numero: inicializarCampo(), // Ej: "1234"
    direccion: inicializarCampo(), // Ej: "Av. Santa Fe"
    pisoDepto: inicializarCampo(false), 
    letraDepto: inicializarCampo(false),
    pais: inicializarCampo(),
    provincia: inicializarCampo(),
    ciudad: inicializarCampo(),
    codigoPostal: inicializarCampo(),
    moneda: 'ARS',
  });

  const [campos, setCampos] = useState(inicializarCampos());
  const popupCompra = useRef(null);

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
      calcularCotizaciones();
    }, []);

  useEffect(() => {
    setMoneda(campos.moneda.valor);
  }, [campos.moneda]);


  const camposCompletos = Object.values(campos)
    .filter(campo => campo.requerido)
    .every(campo => campo.valor.trim() !== '');

  const setValorDe = (campo) => (event) => {
    if (error) setError(null); 
    setCampos(prev => ({
      ...prev,
      [campo]: { ...prev[campo], valor: event.target.value }
    }));
  };

  const handleObtenerIdUsuario = async () => {
   try {
      const token = localStorage.getItem("authToken"); 
      if (!token) {
        throw new Error('Debe iniciar sesión para hacer una compra');
      }
      const perfil = await obtenerPerfilUsuario(token);
      console.log('Perfil del usuario:', perfil);
      console.log('ID del usuario:', perfil.usuario._id);
      return perfil.usuario._id;
    } catch (error) {
    console.error('Error al obtener el perfil del usuario:', error);
    throw error; 
    } 
  };

  function adaptarMonedaALaBase(monedaFea){
      if(monedaFea == 'ARS') return 'PESO_ARG';
      else if(monedaFea == 'USD') return 'DOLAR_USA';
      else if(monedaFea == 'BRL') return 'REAL';
      else return 'PESO_ARG';
  }

  const handleComprar = async () => {
    setCargando(true);
    setError(null);
    try{
      const userID = await handleObtenerIdUsuario();
        const payload = {
          comprador: userID,
          moneda: adaptarMonedaALaBase(campos.moneda.valor),
          direccionEntrega: {
            calle: {
              calle: campos.direccion.valor,
              altura: parseInt(campos.numero.valor, 10),
            },
            ubicacion: {
              pais: campos.pais.valor,
              provincia: campos.provincia.valor,
              ciudad: campos.ciudad.valor,
            },
            codigoPostal: parseInt(campos.codigoPostal.valor, 10),
            piso: parseInt(campos.pisoDepto.valor, 10) || undefined,
            departamento: campos.letraDepto.valor || undefined
          },
          items: carrito.map(item => ({
            producto: item.id, 
            cantidad: item.cantidad
          }))
        };

        if (isNaN(payload.direccionEntrega.calle.altura) || payload.direccionEntrega.calle.altura <= 0) {
          setError("El 'Número (Altura)' de la calle debe ser un número válido.");
          setCargando(false);
          return;
        }

        if (isNaN(payload.direccionEntrega.codigoPostal) || payload.direccionEntrega.codigoPostal <= 0) {
          setError("El 'Código Postal' debe ser un número válido.");
          setCargando(false);
          return;
        }

        if (payload.direccionEntrega.piso !== undefined && (isNaN(payload.direccionEntrega.piso) || payload.direccionEntrega.piso <= 0)) {
          setError("El 'Piso' debe ser un número válido.");
          setCargando(false);
          return;
        }

          console.log("Enviando pedido:", payload);
          await crearPedido(payload); 
      
          if(popupCompra.current){
            popupCompra.current.showModal();
          }
          limpiarCarrito();

    } catch (err) {
      console.error("Error al crear el pedido:", err);
      setError(err.message || "No se pudo procesar el pedido. Intente nuevamente más tarde.");
    } finally {
      setCargando(false);
    }
  };
  
  const handleCancelar = () => {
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
              <span>{ponerFacheroMoneda(producto.moneda)} {formatCurrency(producto.precio, producto.moneda)}</span>
            </div>
          ))}
          <Divider style={{ margin: '1rem 0' }} />
          <div className="resumen-total">
            <Typography variant="h6">Total: </Typography>

                
              <div className="select-y-total">
                <select 
                  value={campos.moneda?.valor || ""} 
                  onChange={setValorDe('moneda')} 
                  className="select-moneda"
                >
                  <option value="ARS">ARS</option>
                  <option value="USD">USD</option>
                  <option value="BRL">BRL</option>
                </select>
              </div>
            




            <Typography variant="h6">{formatCurrency(precioTotalProductos, carrito[0]?.moneda)}</Typography>
          </div>
        </div>
        
        <Divider style={{ margin: '2rem 0' }} />

        <p className="info">Ya casi estamos! Por favor, complete sus datos personales para finalizar la compra.</p>

        {error && (
          <Typography color="error" variant="body1" style={{ textAlign: 'center', margin: '1rem 0', fontWeight: 'bold' }}>
            {error}
          </Typography>
        )}

        <form>
          <TextField
            placeholder="Pais"
            aria-label="Pais"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.pais.valor}
            onChange={setValorDe('pais')}
            className="campo"
            disabled={cargando}
          />
          <TextField
            placeholder="Provincia"
            aria-label="Provincia"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.provincia.valor}
            onChange={setValorDe('provincia')}
            className="campo"
            disabled={cargando}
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
            disabled={cargando}
          />
          <TextField
            placeholder="Dirección (Calle)"
            aria-label="La calle en donde queres recibir el pedido"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            value={campos.direccion.valor}
            onChange={setValorDe('direccion')}
            className="campo" 
            disabled={cargando}
          />
          <TextField
            placeholder="Numero (Altura)"
            aria-label="La altura de la calle"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            type="text"
            value={campos.numero.valor}
            onChange={setValorDe('numero')}
            className="campo"
            disabled={cargando}
          />
          <TextField
            placeholder="Piso (Opcional)"
            aria-label="Piso del departamento, campo opcional"
            fullWidth
            margin="normal"
            value={campos.pisoDepto.valor}
            onChange={setValorDe('pisoDepto')}
            className="campo"
            disabled={cargando}
          />
          <TextField
            placeholder="Departamento letra (Opcional)"
            aria-label="Departamento letra, campo opcional"
            fullWidth
            margin="normal"
            value={campos.letraDepto.valor}
            onChange={setValorDe('letraDepto')}
            className="campo"
            disabled={cargando}
          />
          <TextField
            placeholder="Código Postal"
            aria-label="Código Postal"
            aria-required="true"
            required
            fullWidth
            margin="normal"
            value={campos.codigoPostal.valor}
            onChange={setValorDe('codigoPostal')}
            className="campo"
            disabled={cargando}
          />

          <div className="actions">
            <Button onClick={handleCancelar} disabled={cargando}>Cancelar</Button>
            <Button 
              variant="contained" 
              disabled={!camposCompletos || carrito.length === 0 || cargando} // Deshabilitado si no hay items o si está cargando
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