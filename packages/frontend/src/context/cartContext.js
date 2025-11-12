import React, { createContext, useContext, useState, useEffect } from "react";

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
    const [carrito, setCarrito] = useState([]); 
    const [cantidadTotalProductos, setCantidadTotalProductos] = useState(0);

    useEffect(() => {
      const carritoInicial = obtenerCarritoInicial();
      setCarrito(carritoInicial);
    }, []);

    const limpiarCarrito = () => setCarrito([]);
    
    const mostrarCarrito = () => setOpen(true);

    const esconderCarrito = () => setOpen(false);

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

    // Calcular total automáticamente cuando cambia el carrito
    useEffect(() => {
      const total = carrito.reduce(
        (acc, item) => acc + (item.precio * (item.cantidad || 1)),
        0
      );
      setCantidadTotalProductos(total);
    }, [carrito]);

    // Persistir en localStorage cuando cambie el carrito
    useEffect(() => {
      if (typeof window !== "undefined") {
        localStorage.setItem('carrito-compras', JSON.stringify(carrito));
      }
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
                cantidadTotalProductos,
                eliminarDelCarrito,
                setCarrito
            }}
        >
            {children}
        </CartContext.Provider>
    );
}