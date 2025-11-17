import React, { createContext, useContext, useState, useEffect } from "react";
import { obtenerCotizaciones } from "../services/conversorMonedaService";

const CartContext = createContext();

export const useCartContext = () => useContext(CartContext);

const obtenerCarritoInicial = () => {
  
  const guardado = localStorage.getItem('carrito-compras');
  if (guardado) {
    try {
      return JSON.parse(guardado);
    } catch (e) {
      console.error("Error al parsear el carrito de localStorage", e);
      return [];
    }
  }
  return [];
};

export const CartProvider = ({ children }) => {
    const [open, setOpen] = useState(false);
    const [carrito, setCarrito] = useState(obtenerCarritoInicial);
    const [precioTotalProductos, setPrecioTotalProductos] = useState(0);
    const [cotizacionPeso, setCotizacionPeso] = useState(0);
    const [cotizacionReal, setCotizacionReal] = useState(0);
    const [moneda, setMoneda] = useState('ARS'); //del front

    const limpiarCarrito = () => setCarrito([]);
    
    const mostrarCarrito = () => setOpen(true);

    const esconderCarrito = () => setOpen(false);

    async function calcularCotizaciones(){
      const jsonCotizaciones = await obtenerCotizaciones();

      if(!jsonCotizaciones){
        throw new Error("No se pudo conseguir las cotizaciones");
      }

      setCotizacionPeso(jsonCotizaciones.pesoArgentino);
      setCotizacionReal(jsonCotizaciones.real);
      
      return null;
    }

    const ponerFacheroMoneda = (moneda) => {
      if(moneda == 'PESO_ARG'){
        return 'ARS';
      } else if(moneda == 'DOLAR_USA'){
          return 'USD'
      } else if (moneda == 'REAL'){
          return 'BRL';
      } else return moneda
    }

    const pasarCarritoAPesos = (carritoEnDiferentesMonedas) => {
      return carritoEnDiferentesMonedas.map(i => pasarAPesos(i));
    }

    const pasarCarritoADolares = (carritoEnDiferentesMonedas) => {
      return carritoEnDiferentesMonedas.map(i => pasarADolares(i));
    }
    
    const pasarCarritoAReales = (carritoEnDiferentesMonedas) => {
      return carritoEnDiferentesMonedas.map(i => pasarAReales(i));
    }

    const pasarAPesos = (item) => {
      if(item.moneda == 'PESO_ARG'){
        return item;
      } else if(item.moneda == 'DOLAR_USA'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : item.precio * cotizacionPeso
          };
      } else if (item.moneda == 'REAL'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : (item.precio / cotizacionReal) * cotizacionPeso
          };
      } else return item
    }

    const pasarADolares = (item) => {
      if(item.moneda == 'DOLAR_USA'){
        return item;
      } else if(item.moneda == 'PESO_ARG'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : item.precio / cotizacionPeso
          };
      } else if (item.moneda == 'REAL'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : item.precio / cotizacionReal
          };
      } else return item
    }
    
    const pasarAReales = (item) => {
      if(item.moneda == 'REAL'){
        return item;
      } else if(item.moneda == 'PESO_ARG'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : (item.precio / cotizacionPeso) * cotizacionReal
          };
      } else if (item.moneda == 'DOLAR_USA'){
          return {
            producto : item.producto,
            cantidad : item.cantidad,
            precio : (item.precio) * cotizacionReal 
          };
      } else return item
    }

    const actualizarCarrito = (productoAAgregar) => {
        setCarrito(prevCarrito => {
          const productoExistente = prevCarrito.find(p => p.id === productoAAgregar.id);

          if (productoExistente) {
            return prevCarrito.map(p => 
              p.id === productoAAgregar.id
                ? { ...p, cantidad: p.cantidad + productoAAgregar.cantidad } 
                : p
            );
          } else {
            return [...prevCarrito, productoAAgregar];
          }
        });
    }

    const eliminarDelCarrito = (id) => {
      setCarrito(prev => prev.filter(item => item.id !== id));
    };

    // Calcular total automÃ¡ticamente cuando cambia el carrito
    useEffect(() => {
      let carritoAux = pasarCarritoAPesos(carrito);
      
      if(moneda == 'USD'){
        carritoAux = pasarCarritoADolares(carrito);
      } else if(moneda == 'BRL'){
        carritoAux = pasarCarritoAReales(carrito);
      }

      const total = carritoAux.reduce(
        (acc, item) => acc + (item.precio * (item.cantidad || 1)),
        0
      );
      setPrecioTotalProductos(total);
    }, [carrito, precioTotalProductos, cotizacionPeso, cotizacionReal, moneda]);

    // Persistir en localStorage cuando cambie el carrito
    useEffect(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem('carrito-compras', JSON.stringify(carrito));
      }
      calcularCotizaciones();
    }, [carrito]);

    

    return(
        <CartContext.Provider
            value={{
                carrito,
                limpiarCarrito,
                open,
                mostrarCarrito,
                esconderCarrito,
                actualizarCarrito,
                precioTotalProductos,
                eliminarDelCarrito,
                setCarrito, 
                ponerFacheroMoneda,
                calcularCotizaciones,
                pasarCarritoADolares,
                pasarCarritoAReales,
                setMoneda,
                moneda
            }}
        >
            {children}
        </CartContext.Provider>
    );
}