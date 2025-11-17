import React, { act } from "react";
import "./carritoDesplegable.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef } from "react";
import { useCartContext } from "../../context/cartContext";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(amount);
const CarritoDesplegable = () => {
  
  const {open, esconderCarrito, carrito, limpiarCarrito, precioTotalProductos, eliminarDelCarrito, ponerFacheroMoneda, moneda } = useCartContext();


  const navegar = useNavigate();

  const closeButtonRef = useRef(null);

  useEffect(() => {
    // Solo si el panel está visible (abierto)
    if (open) {
      const timer = setTimeout(() => {
        closeButtonRef.current?.focus(); // Mueve el foco al botón de cerrar
      }, 100); // El delay ayuda a esperar que la transición CSS termine

      // Función para manejar la tecla 'Escape'
      const handleEsc = (event) => {
        if (event.key === "Escape") {
          esconderCarrito(); // Cierra el desplegable
        }
      };

      window.addEventListener("keydown", handleEsc);
      
      // Quitamos el timer y el listener cuando se cierra
      return () => {
        clearTimeout(timer);
        window.removeEventListener("keydown", handleEsc);
      };
    }
  }, [open, esconderCarrito]); // Dependencias: se ejecuta cuando 'open' cambia

  return (
    <div className={`cart-drawer ${open ? "open" : ""}`}>
      <div className="cart-header">
        <h2>CARRITO DE COMPRAS</h2>
        <button aria-label="Cerrar carrito" ref={closeButtonRef} className="close-btn" onClick={esconderCarrito}>
          ✕
        </button>
      </div>

      <div className="cart-content">
        {carrito.length === 0 ? (
          <p className="empty-cart">Tu carrito está vacío.</p>
        ) : (
          <>
            {carrito.map((item, i) => (
              <div key={i} className="cart-item">
                <img
                  src={item.fotos?.[0] || "https://via.placeholder.com/80"}
                  alt={item.titulo}
                />
                <div className="cart-item-info">
                  <h4>{item.titulo}</h4>
                  <p>
                    {item.cantidad || 1} x {ponerFacheroMoneda(item.moneda)} {formatCurrency(item.precio)}
                  </p>
                  <p className="subtotal">
                    {formatCurrency(item.precio * (item.cantidad || 1))}
                  </p>
                </div>
                <button aria-label="Eliminar producto del carrito" className="btn-remove" onClick={() => eliminarDelCarrito(item.id)}>
                  ✕
                </button>
              </div>
            ))}

            <div className="cart-summary">
              <h3>Total: {moneda} {formatCurrency(precioTotalProductos, carrito[0].moneda)}</h3>
              <button className="btn-confirm" onClick={() => navegar("/checkout")}>Finalizar compra</button>
              <button className="btn-clear" onClick={() => { limpiarCarrito(); navegar("/"); }}>
                Vaciar carrito
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CarritoDesplegable;
