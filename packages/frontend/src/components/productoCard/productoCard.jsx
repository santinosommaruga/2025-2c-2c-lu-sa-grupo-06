import CarouselItem from "../productoItem/carouselItem.jsx";
import "./productoCard.css";

export default function ProductoCard({productos}) {

  if (!Array.isArray(productos) || productos.length === 0) {
    return <p className="carousel-empty">No hay productos disponibles</p>;
  }

  return (
      <div className="product-container">
        <h2 className="product-title">Todos nuestros productos</h2>
        <div className="product-grid">
          {productos.map((producto) => (
            <CarouselItem producto={producto} key={producto.id} />
          ))}
        </div>
      </div>
    );
  }
