import React, { useState, useEffect } from 'react';
import "./post.css";
import { obtenerCategorias } from '../../services/categoriasService.js';

const Post = () => {
    
    const requiredAsterisk = <span className="asterisk">*</span>;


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
        <div className="main-container"> 

            <div className="form-general">
                <h1 className="main-h1">Publicá tu producto</h1>

                <form id="product-form">
                    <div>
                        <label className="label-nombre">
                            Nombre del producto{requiredAsterisk}
                        </label>
                        <input 
                            type="text" 
                            id="name" 
                            name="name" 
                            required
                            className="input-nombre"
                            placeHolder="Nombre..."
                        />
                    </div>


                    <div>
                        <label className="label-description">
                            Descripción{requiredAsterisk}
                        </label>
                        <textarea 
                            id="description" 
                            name="description" 
                            rows="2" 
                            required
                            className="input-description"
                            placeHolder="..."
                        ></textarea>
                    </div>

                    {/* Categoría (OPCIONAL) */}
                    <div>
                        <label className="label-categoria">
                            Categoría
                        </label>
                        <select 
                            id="category" 
                            name="category" 
                            defaultValue=""
                            className="input-categoria"
                        >
                            <option value="">Selecciona una Categoría (opcional)</option>
        
                            {/* Aquí generamos las opciones dinámicamente */}
                            {categorias.map((categoria) => (
                                <option key={categoria._id} value={categoria._id}>
                                    {categoria.nombre}
                                </option>
        ))}
        
    </select>
</div>

                    <div className="precio-moneda">
                        <div>
                            <label className="label-price">
                                Precio{requiredAsterisk}
                            </label>
                            
                                <input 
                                    type="number" 
                                    id="price" 
                                    name="price" 
                                    required 
                                    min="1" 
                                    step="0.01"
                                    className="input-precio"
                                    placeHolder="0,00"
                                />
                            
                        </div>

                        <div>
                            <label className="label-moneda">
                                Moneda{requiredAsterisk}
                            </label>
                            <select 
                                id="currency" 
                                name="currency" 
                                required
                                defaultValue=""
                                className="input-moneda"
                            >
                                <option value="" disabled>Selecciona la moneda</option>
                                <option value="ARS">Pesos Argentinos (ARS)</option>
                                <option value="USD">Dólares (USD)</option>
                                <option value="BRL">Reales (BRL)</option>
                            </select>
                        </div>
                    </div>

                    {/* Stock (OPCIONAL) */}
                    <div>
                        <label className="label-stock">
                            Stock (Cantidad disponible)
                        </label>
                        <input 
                            type="number" 
                            id="stock" 
                            name="stock" 
                            min="1" 
                            placeholder="Ej: 10"
                            className="input-stock"
                        />
                    </div>

                    
                    <div>
                        <label className="label-fotos">
                            Adjunta fotos del producto
                        </label>
                        <input 
                            type="file" 
                            id="photos" 
                            name="photos" 
                            accept="image/*" 
                            multiple
                            className="input-fotos"
                        />
                        <p className="p-fotos">
                            Puedes seleccionar una o más imágenes.
                        </p>
                    </div>

                    <div>
                        <button type="submit"
                                className="post">
                            Publicar
                        </button>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Post;
