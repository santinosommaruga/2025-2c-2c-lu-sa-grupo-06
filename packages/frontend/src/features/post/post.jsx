import React, { useState, useEffect, useRef } from 'react';
import "./post.css";
import { crearProducto } from '../../services/productosService.js';
import { obtenerCategorias } from '../../services/categoriasService.js';

const Post = () => {
    
    const requiredAsterisk = <span className="asterisk">*</span>;

    const popupPost = useRef(null);
    const popupPostError = useRef(null);
    const [categorias, setCategorias] = useState([]);
    const [cargandoEnvio, setCargandoEnvio] = useState(false);


    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        categorias: [],
        precio: '',
        moneda: '',
        stock: ''
    });

    const [newPhotos, setNewPhotos] = useState(null);
    
    

    useEffect(() => {
        const cargarCategorias = async () => {
            try {
                const categoriasCargadas = await obtenerCategorias();
                const categoriasReales = categoriasCargadas.data || [];
                
                const categoriasValidas = categoriasReales.filter(categoria => categoria.id);
                
                setCategorias(categoriasValidas);
            } catch (error) {
                console.error("Error al cargar categorías:", error);
            }
        };
        cargarCategorias();
    }, []);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: value
        }));
    };

    

    const handleCategoryChange = (e, categoryId) => {
        const { checked } = e.target;

        setFormData(prevData => {
            const currentCategories = prevData.categorias; 
            let updatedCategories;

            if (checked) {
                updatedCategories = [...currentCategories, categoryId];
            } else {
                updatedCategories = currentCategories.filter(id => id !== categoryId);
            }

            return {
                ...prevData,
                categorias: updatedCategories 
            };
        });
    };

    const handleFileChange = (e) => {
        setNewPhotos(e.target.files);
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        setCargandoEnvio(true);
        
        const dataParaEnviar = new FormData();

        dataParaEnviar.append('titulo', formData.nombre);
        dataParaEnviar.append('descripcion', formData.descripcion);
        dataParaEnviar.append('precio', formData.precio);
        dataParaEnviar.append('moneda', formData.moneda);
        dataParaEnviar.append('stock', formData.stock);
        dataParaEnviar.append('categorias', JSON.stringify(formData.categorias));

        if (newPhotos) {
            for (let i = 0; i < newPhotos.length; i++) {
                dataParaEnviar.append('fotos', newPhotos[i]); 
            }
        }

        try {
            await crearProducto(dataParaEnviar); 
            
            if (popupPost.current) {
                popupPost.current.showModal();
            }
        } catch (error) {
            console.error("Error al crear el producto:", error);
            if (popupPostError.current) {
                popupPostError.current.showModal();
            }
            //alert("Hubo un error al crear el producto.");
        } finally {
            setCargandoEnvio(false);
        }
    };


    
    return (
        <div className="main-container"> 

            <div className="form-general">
                <h1 className="main-h1">Publicá tu producto</h1>

                <form id="product-form" onSubmit={handleSubmit}>
                    <div>
                        <label className="label-nombre">
                            Nombre del producto{requiredAsterisk}
                        </label>
                        <input 
                            type="text" 
                            id="nombre" 
                            name="nombre" 
                            required
                            className="input-nombre"
                            placeHolder="Nombre..."
                            aria-required="true"
                            value={formData.nombre}
                            onChange={handleChange}
                        />
                    </div>


                    <div>
                        <label className="label-description">
                            Descripción
                        </label>
                        <textarea 
                            id="descripcion" 
                            name="descripcion" 
                            rows="2"
                            className="input-descripcion"
                            placeHolder="..."
                            aria-required="false"
                            value={formData.descripcion}
                            onChange={handleChange} 
                        ></textarea>
                    </div>

                    {/* Categoría (OPCIONAL) */}
                    <div>
                        <label className="label-categoria">Categorías</label>
                        <div className="m-categorias-checkbox-group" style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '8px', background: '#fff' }}>
                            {categorias.map((categoria) => (
                                <div key={categoria._id} className="m-checkbox-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        id={`cat-${categoria.id}`}
                                        checked={formData.categorias.includes(categoria.id)}
                                        onChange={(e) => handleCategoryChange(e, categoria.id)}
                                        style={{ width: 'auto' }}
                                    />
                                    <label htmlFor={`cat-${categoria.id}`} style={{ marginBottom: 0, fontWeight: 'normal' }}>
                                        {categoria.nombre}
                                    </label>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="precio-moneda">
                        <div>
                            <label className="label-price">
                                Precio{requiredAsterisk}
                            </label>
                            
                                <input 
                                    type="number" 
                                    id="precio" 
                                    name="precio" 
                                    required
                                    aria-required="true" 
                                    min="1" 
                                    step="0.01"
                                    className="input-precio"
                                    placeHolder="0,00"
                                    value={formData.precio} 
                                    onChange={handleChange}
                                />
                            
                        </div>

                        <div>
                            <label className="label-moneda">
                                Moneda{requiredAsterisk}
                            </label>
                            <select 
                                id="moneda" 
                                name="moneda" 
                                required
                                aria-required="true"
                                className="input-moneda"
                                value={formData.moneda}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Selecciona la moneda</option>
                                <option value="PESO_ARG">Pesos Argentinos (ARS)</option>
                                <option value="DOLAR_USA">Dólares (USD)</option>
                                <option value="REAL">Reales (BRL)</option>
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
                            value={formData.stock}
                            onChange={handleChange}
                        />
                    </div>

                    
                    <div>
                        <label className="label-fotos">
                            Adjunta fotos del producto
                        </label>
                        <input 
                            type="file" 
                            id="fotos" 
                            name="fotos" 
                            accept="image/*" 
                            multiple
                            className="input-fotos"
                            aria-required="false"
                            onChange={handleFileChange}
                        />
                        <p className="p-fotos">
                            Puedes seleccionar una o más imágenes.
                        </p>
                    </div>

                    <div>
                        <button type="submit" aria-label="Publicar Producto" className="post" disabled={cargandoEnvio}>
                            {cargandoEnvio ? 'Publicando...' : 'Publicar'}
                        </button>
                    </div>

                <dialog className = "pop-up" ref={popupPost}>
                <p>Producto publicado correctamente!</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>

                <dialog className = "pop-up" id="error2" ref={popupPostError}>
                <p>Hubo un error al crear el producto. Inténtelo de nuevo</p>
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
