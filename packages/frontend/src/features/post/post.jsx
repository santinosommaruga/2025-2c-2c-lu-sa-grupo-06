import React, { useState, useEffect, useRef } from 'react';
import "./post.css";
import { obtenerCategorias } from '../../services/categoriasService.js';

const Post = () => {
    
    const requiredAsterisk = <span className="asterisk">*</span>;

    const popupPost = useRef(null);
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

    const handlePublicar = () => {
        if(popupPost.current){
            popupPost.current.showModal();
        }
    }
    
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
                            aria-required="true"
                        />
                    </div>


                    <div>
                        <label className="label-description">
                            Descripción
                        </label>
                        <textarea 
                            id="description" 
                            name="description" 
                            rows="2"
                            className="input-description"
                            placeHolder="..."
                            aria-required="false"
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
                            aria-required="false"
                        >
                            <option value="">Selecciona una Categoría (opcional)</option>
        
                            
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
                                    aria-required="true" 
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
                                aria-required="true"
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

                    <div>
                        <label className="label-stock">
                            Stock (Cantidad disponible) {requiredAsterisk}
                        </label>
                        <input 
                            type="number" 
                            id="stock" 
                            name="stock" 
                            required
                            min="1" 
                            placeholder="Ej: 10"
                            className="input-stock"
                            aria-required="true"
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
                            aria-required="false"
                        />
                        <p className="p-fotos">
                            Puedes seleccionar una o más imágenes.
                        </p>
                    </div>

                    <div>
                        <button type="submit" aria-label="Publicar Producto" className="post" onClick={handlePublicar}>
                            Publicar
                        </button>
                    </div>

                <dialog className = "pop-up" ref={popupPost}>
                <p>Producto publicado correctamente!</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>

                </form>
            </div>
        </div>
    );
};

export default Post;
