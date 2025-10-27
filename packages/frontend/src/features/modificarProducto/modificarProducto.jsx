import React, { useState, useEffect } from 'react';
import "./modificarProducto.css";
import { obtenerCategorias } from '../../services/categoriasService.js';

const ModificarProducto = () => {

    const [categorias, setCategorias] = useState([]);

    const cargarCategorias = async () => {
        const categoriasCargadas = await obtenerCategorias();
        setCategorias(categoriasCargadas.data || []);
    };

    useEffect(() => {
        try {
            cargarCategorias();
        } catch (error) {
            console.error("Error al cargar categorías:", error);
        }
        }, [])

    return (
        <div className="m-main-container"> 

            <div className="m-form-general">
                <h1 className="m-main-h1">Modificá tu producto</h1>

                <form id="product-form">

                    <div>
                        <label htmlFor="name" className="label-nombre">
                            Nombre del producto
                        </label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            required
                            className="input-nombre"
                        />
                    </div>


                    <div>
                        <label htmlFor="description" className="label-description">
                            Descripción
                        </label>
                        <textarea 
                            id="description" 
                            name="description" 
                            rows="2" 
                            required
                            className="input-description"
                        ></textarea>
                    </div>

                    {/* Categoría (OPCIONAL) */}
                    <div>
                        <label htmlFor="category" className="label-categoria">
                            Categoría
                        </label>
                        <select 
                            id="category" 
                            name="category" 
                            defaultValue=""
                            className="input-categoria"
                        >
                            <option value="">Categoría</option>
        
                            {/* Aquí generamos las opciones dinámicamente */}
                            {categorias.map((categoria) => (
                                <option key={categoria._id} value={categoria._id}>
                                    {categoria.nombre}
                                </option>
        ))}
        
    </select>
</div>

                    <div className="m-precio-moneda">
                        <div>
                            <label htmlFor="price" className="label-price">
                                Precio
                            </label>
                            
                                <input 
                                    type="number" 
                                    id="price" 
                                    name="price" 
                                    required 
                                    min="1" 
                                    step="0.01"
                                    className="m-input-precio"
                                />
                            
                        </div>

                        <div>
                            <label htmlFor="currency" className="label-moneda">
                                Moneda
                            </label>
                            <select 
                                id="currency" 
                                name="currency" 
                                required
                                defaultValue=""
                                className="m-input-moneda"
                            >
                                <option value="" disabled>Moneda</option> 
                                {/* poner como valor el que ya tiene el producto */}
                                <option value="ARS">Pesos Argentinos (ARS)</option>
                                <option value="USD">Dólares (USD)</option>
                                <option value="BRL">Reales (BRL)</option>
                            </select>
                        </div>
                    </div>

                    {/* Stock (OPCIONAL) */}
                    <div>
                        <label htmlFor="stock" className="label-stock">
                            Stock
                        </label>
                        <input 
                            type="number" 
                            id="stock" 
                            name="stock" 
                            min="1" 
                            className="input-stock"
                        />
                    </div>

                    
                    <div>
                        <label htmlFor="photos" className="label-fotos">
                            Agrega o elimina fotos del producto
                        </label>
                        <input 
                            type="file" 
                            id="photos" 
                            name="photos" 
                            accept="image/*" 
                            multiple
                            className="input-fotos"
                        />
                        <p className="m-p-fotos">
                            Puedes seleccionar una o más imágenes.
                        </p>
                    </div>

                    <div>
                        <button type="submit"
                                className="update">
                            Modificar
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default ModificarProducto;