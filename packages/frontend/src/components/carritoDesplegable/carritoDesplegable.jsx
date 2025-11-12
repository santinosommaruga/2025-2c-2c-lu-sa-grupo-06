import React, { act } from "react";
import "./carritoDesplegable.css";
import { useNavigate } from "react-router-dom";
import { set } from "mongoose";
import { useCartContext } from "../../context/cartContext";

const formatCurrency = (amount) =>
  new Intl.NumberFormat("es-AR", {
    style: "currency",
    currency: "ARS",
  }).format(amount);
//{ visible, onClose, carrito, limpiarCarrito, setCarrito } los parametros
const CarritoDesplegable = () => {
  
  const {open, esconderCarrito, carrito, limpiarCarrito, cantidadTotalProductos, eliminarDelCarrito } = useCartContext();
  
  // const total = carrito.reduce(
  //   (acc, item) => acc + item.precio * (item.cantidad || 1),
  //   0
  // ); //moviendo a cart context

  // const eliminarDelCarrito = (id) => {
  //   const nuevoCarrito = carrito.filter((item) => item.id !== id);
  //   limpiarCarrito();
  //   setCarrito(nuevoCarrito);
  // }; //moviendo a cart context

  const navegar = useNavigate();

  return (
    <div className={`cart-drawer ${open ? "open" : ""}`}>
      <div className="cart-header">
        <h2>CARRITO DE COMPRAS</h2>
        <button aria-label="Cerrar carrito" className="close-btn" onClick={esconderCarrito}>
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
                    {item.cantidad || 1} x {formatCurrency(item.precio)}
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
              <h3>Total: {formatCurrency(cantidadTotalProductos)}</h3>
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
