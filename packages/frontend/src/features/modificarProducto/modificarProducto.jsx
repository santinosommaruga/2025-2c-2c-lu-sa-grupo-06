import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import "./modificarProducto.css";
import { obtenerCategorias } from '../../services/categoriasService.js';
import { obtenerProductoPorId } from '../../services/productosService.js';
import { actualizarProducto } from '../../services/productosService.js';
import { set } from 'mongoose';

const ModificarProducto = () => {

    const [categorias, setCategorias] = useState([]);
    const [producto, setProducto] = useState(null);
    const popupPut = useRef(null);

    const [cargandoEnvio, setCargandoEnvio] = useState(false);

    const {id} = useParams();

    const CLOUDINARY_CLOUD_NAME = process.env.REACT_APP_CLOUDINARY_CLOUD_NAME; 
    const CLOUDINARY_UPLOAD_PRESET = process.env.REACT_APP_CLOUDINARY_UPLOAD_PRESET;


    const [formData, setFormData] = useState({
        nombre: '',
        descripcion: '',
        categorias: [],
        precio: '',
        moneda: '',
        stock: '',
        activo: true
    });

    // 'existingPhotos' guarda las fotos que ya venían con el producto
    const [existingPhotos, setExistingPhotos] = useState([]);
    // 'newPhotos' guarda los *nuevos* archivos seleccionados por el usuario
    const [newPhotos, setNewPhotos] = useState(null); // Será un objeto FileList


    useEffect(() => {
        const cargarDatos = async () => {
            try {
                const productoObtenido = await obtenerProductoPorId(id);
                setProducto(productoObtenido);

                const categoriasCargadas = await obtenerCategorias();
                setCategorias(categoriasCargadas.data || []);

            } catch (error) {
                console.error("Error al cargar datos:", error);
            }
        };

        cargarDatos();
    }, [id]); 

    useEffect(() => {
    // Si 'producto' NO es null (es decir, ya se cargó)
        if (producto) {
            setFormData({
                nombre: producto.titulo || '',
                descripcion: producto.descripcion || '',
                categorias: producto.categorias || [],
                precio: producto.precio || '',
                moneda: producto.moneda || '',
                stock: producto.stock || '',
                activo: producto.activo === true 
            });
        
            setExistingPhotos(producto.fotos || []);
        }
    }, [producto]); 


    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleCategoryChange = (e, categoryId) => {

        const { checked } = e.target;

        setFormData(prevData => {
            console.log('Array actual (tipo 1er elem):', prevData.categorias, typeof prevData.categorias[0]);
            const currentCategories = prevData.categorias; 
            let updatedCategories;

            if (checked) {
                // Si se marca, se agrega el ID al array (si no está ya)
                if (!currentCategories.includes(categoryId)) { 
                    updatedCategories = [...currentCategories, categoryId];
                } else {
                    updatedCategories = currentCategories;
                }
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

    // Función para simular la eliminación de una foto existente
    const handleRemoveExistingPhoto = (urlToDelete) => {
        setExistingPhotos(prevPhotos => prevPhotos.filter(url => url !== urlToDelete));
    };

    const subirImagenACloudinary = async (file) => {
        const data = new FormData();
        data.append("file", file);
        data.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
        data.append("cloud_name", CLOUDINARY_CLOUD_NAME);

        try {
            const response = await fetch(
                `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`,
                { method: "POST", body: data }
            );
            const fileData = await response.json();
            return fileData.secure_url; 
        } catch (error) {
            console.error("Error subiendo imagen:", error);
            throw error;
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setCargandoEnvio(true);

        try {
            let nuevasUrls = [];
            if (newPhotos && newPhotos.length > 0) {
                const promesas = Array.from(newPhotos).map(foto => subirImagenACloudinary(foto));
                nuevasUrls = await Promise.all(promesas);
            }

            const fotosFinales = [...existingPhotos, ...nuevasUrls];

            const dataParaEnviar = {
                titulo: formData.nombre,
                descripcion: formData.descripcion,
                categorias: formData.categorias,
                precio: Number(formData.precio),
                moneda: formData.moneda,
                stock: Number(formData.stock),
                activo: formData.activo,
                fotos: fotosFinales 
            };
        
            await actualizarProducto(id, dataParaEnviar);
            
            if (popupPut.current) {
                popupPut.current.showModal();
            }

        } catch (error) {
            console.error("Error al modificar el producto:", error);
            alert("Hubo un error al modificar.");
        } finally {
            setCargandoEnvio(false); 
        }
    };

    return (
        <div className="m-main-container"> 
            <div className="m-form-general">
                <h1 className="m-main-h1">Modificá tu producto</h1>

                <form id="product-form" onSubmit={handleSubmit}>

                    <div>
                        <label htmlFor="nombre" className="label-nombre">Nombre del producto</label>
                        <input 
                            type="text" 
                            id="nombre" 
                            name="nombre"
                            required
                            className="input-nombre"
                            value={formData.nombre} 
                            onChange={handleChange}
                        />
                    </div>

                    <div>
                        <label htmlFor="descripcion" className="label-descripcion">Descripción</label>
                        <textarea 
                            id="descripcion" 
                            name="descripcion" 
                            rows="2" 
                            className="input-descripcion"
                            value={formData.descripcion}
                            onChange={handleChange}
                        ></textarea>
                    </div>
                    

                    <div>
                        <label className="label-categoria">Categorías</label>
                        <div className="m-categorias-checkbox-group" style={{ padding: '10px', border: '2px solid rgb(175, 224, 255)', borderRadius: '8px', background: '#fff' }}>
                            {categorias.map((categoria) => (
                                <div key={categoria.id} className="m-checkbox-item" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    <input
                                        type="checkbox"
                                        id={`cat-${categoria._id}`}
                                        name="categories" 
                                        value={categoria.id}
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

                    <div className="m-precio-moneda">
                        <div>
                            <label htmlFor="precio" className="label-precio">Precio</label>
                            <input 
                                type="number" 
                                id="precio" 
                                name="precio" 
                                required 
                                min="1" 
                                step="0.01"
                                className="m-input-precio"
                                value={formData.precio}
                                onChange={handleChange}
                            />
                        </div>
                        <div>
                            <label htmlFor="moneda" className="label-moneda">Moneda</label>
                            <select 
                                id="moneda" 
                                name="moneda" 
                                required
                                className="m-input-moneda"
                                value={formData.moneda}
                                onChange={handleChange}
                            >
                                <option value="" disabled>Moneda</option> 
                                <option value="ARS">Pesos Argentinos (ARS)</option>
                                <option value="USD">Dólares (USD)</option>
                                <option value="BRL">Reales (BRL)</option>
                            </select>
                        </div>
                    </div>
                    
                    <div>
                        <label htmlFor="stock" className="label-stock">Stock</label>
                        <input 
                            type="number" 
                            id="stock" 
                            name="stock" 
                            min="0" 
                            className="input-stock"
                            value={formData.stock}
                            onChange={handleChange}
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', marginTop: '1rem', gap: '10px' }}>
                        <input 
                            type="checkbox"
                            id="activo"
                            name="activo"
                            className="input-activo"
                            checked={formData.activo} 
                            onChange={handleChange}
                            style={{ width: 'auto', height: 'auto' }}
                        />
                        <label htmlFor="activo" className="label-activo" style={{ marginBottom: 0, fontWeight: 'normal' }}>
                            Producto activo (visible en la tienda)
                        </label>
                    </div>


                    <div>
                        <label className="label-fotos" style={{ marginTop: '1.5rem' }}>Fotos actuales</label>
                        <div className="existing-photos-container" style={{display: 'flex', gap: '10px', flexWrap: 'wrap'}}>
                            {existingPhotos.length > 0 ? existingPhotos.map((url, index) => (
                                // Usamos URL + index como key porque son strings simples
                                <div key={`${url}-${index}`} className="photo-preview" style={{position: 'relative', width: '100px'}}>
                                    <img src={url} alt="Foto existente" style={{width: '100%', borderRadius: '5px'}} />
                                    <button 
                                        type="button"
                                        onClick={() => handleRemoveExistingPhoto(url)}
                                        className="photo-remove-btn"
                                        style={{position: 'absolute', top: 0, right: 0, background: 'red', color: 'white', border: 'none', borderRadius: '50%', width: '20px', height: '20px', cursor: 'pointer'}}
                                    >
                                        X
                                    </button>
                                </div>
                            )) : (
                                <p style={{ fontSize: '0.9rem', color: '#666' }}>No hay fotos existentes.</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <label htmlFor="photos" className="label-fotos" style={{ marginTop: '1rem' }}>
                            Agrega nuevas fotos
                        </label>
                        <input 
                            type="file" id="photos" name="photos" accept="image/*" multiple
                            className="input-fotos" onChange={handleFileChange} 
                        />
                    </div>

                    <div>
                        <button type="submit" className="update" disabled={cargandoEnvio}>
                                {cargandoEnvio ? 'Modificando...' : 'Modificar Producto'}
                        </button>
                    </div>

                </form>
            </div>
            <dialog className = "pop-up" ref={popupPut}>
                <p>Producto modificado correctamente</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>
        </div>
    );
};

export default ModificarProducto;