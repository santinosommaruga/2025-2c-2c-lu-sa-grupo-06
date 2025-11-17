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

    const CLOUDINARY_CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME; 
    const CLOUDINARY_UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;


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

    const subirImagenACloudinary = async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
        data.append("cloud_name", CLOUDINARY_CLOUD_NAME);

        try {
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                {
                    method: "POST",
                    body: data,
                }
            );
            const fileData = await response.json();
            return fileData.secure_url; // Retorna la URL segura (https)
        } catch (error) {
            console.error("Error subiendo imagen a Cloudinary:", error);
            throw error;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        setCargandoEnvio(true);


        try {
            // Primero subimos las fotos a Cloudinary (si hay)
            let urlsDeFotos = [];
            
            if (newPhotos && newPhotos.length > 0) {
                // Creamos un array de promesas para subir todas las fotos en paralelo
                const promesasDeSubida = Array.from(newPhotos).map(foto => 
                    subirImagenACloudinary(foto)
                );
                
                // Esperamos a que todas se suban y obtenemos las URLs
                urlsDeFotos = await Promise.all(promesasDeSubida);
                console.log("Fotos subidas a Cloudinary:", urlsDeFotos);
            }
        
            const dataParaEnviar = {
                titulo: formData.nombre,
                descripcion: formData.descripcion,
                precio: parseFloat(formData.precio), // Asegurar que sea número
                moneda: formData.moneda,
                stock: parseInt(formData.stock),     // Asegurar que sea número
                categorias: formData.categorias,     
                fotos: urlsDeFotos                 
            };

            await crearProducto(dataParaEnviar); 
            
            if (popupPost.current) {
                popupPost.current.showModal();
            }

            setFormData({
                nombre: '', descripcion: '', categorias: [], precio: '', moneda: '', stock: ''
            });
            setNewPhotos(null);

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
                            placeholder="Nombre..."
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
                            placeholder="..."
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
                                    placeholder="0,00"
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
                </form>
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

            </div>
        </div>
    );
};

export default Post;
