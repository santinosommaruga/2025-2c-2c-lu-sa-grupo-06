import React from 'react';
import CarouselItem from "../productoItem/carouselItem.jsx";
import "./productoCard.css"; 

export default function ProductoCard({productos, mostrarTitulo}) {
    return (
        <>
            <br />
            <div className="product-container">
                {mostrarTitulo && (
                <h2 className="product-title">Todos nuestros productos</h2>
                )}
                
                <div className="product-grid"> 
                    {productos.map((producto) => (
                        <CarouselItem producto={producto} key={producto.id} />
                    ))}
                </div>
            </div>
        </>
    );
}