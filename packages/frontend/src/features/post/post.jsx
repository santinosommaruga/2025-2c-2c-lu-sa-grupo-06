import React, { useState, useEffect } from 'react';
import "./post.css";
import { obtenerCategorias } from '../../services/categoriasService.js';

// Componente principal de la aplicación
const App = () => {
    const [message, setMessage] = useState(null);

    // Estilo para el asterisco rojo de campos obligatorios
    const requiredAsterisk = <span className="asterisk">*</span>;

    // Función que simula el envío del formulario
    const handleSubmit = (event) => {
        event.preventDefault();

        // Recoger datos para la demostración
        const form = event.target;
        const productName = form.name.value;
        const productStock = form.stock.value || 'No especificado';
        const fileCount = form.photos.files.length;
        
        // Mensaje de archivos adjuntos
        const fileMessage = fileCount > 0 
            ? `Se adjuntaron ${fileCount} foto${fileCount !== 1 ? 's' : ''}.` 
            : 'No se adjuntaron fotos.';

        // Simulación de éxito
        setMessage({
            type: 'success',
            text: `¡Producto Publicado con Éxito!`,
            details: `Simulación: "${productName}" publicado. Stock: ${productStock}. ${fileMessage}`,
        });

        // Desplazarse al mensaje (comportamiento simulado)
        setTimeout(() => {
            const messageBox = document.getElementById('message-box');
            if (messageBox) {
                messageBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }, 100);
    };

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

                <form id="product-form"onSubmit={handleSubmit}>

              
                    <div>
                        <label htmlFor="name" className="label-nombre">
                            Nombre del producto{requiredAsterisk}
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
                            Descripción{requiredAsterisk}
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
                            <label htmlFor="price" className="label-price">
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
                                />
                            
                        </div>

                        <div>
                            <label htmlFor="currency" className="label-moneda">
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
                        <label htmlFor="stock" className="label-stock">
                            Stock (Cantidad disponible)
                        </label>
                        <input 
                            type="number" 
                            id="stock" 
                            name="stock" 
                            min="0" 
                            placeholder="Ej: 10"
                            className="input-stock"
                        />
                    </div>

                    
                    <div>
                        <label htmlFor="photos" className="label-fotos">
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

                    {/* Botón de Publicación */}
                    <div>
                        <button type="submit"
                                className="post">
                            Publicar
                        </button>
                    </div>

                </form>

                {/* Contenedor para mensajes */}
                {message && (
                    <div id="message-box" 
                         className={`mt-6 p-4 rounded-xl text-center ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`} 
                         role="alert">
                        <p className="font-bold">{message.text}</p>
                        <p>{message.details}</p>
                        <p className="text-sm mt-2 text-green-600">
                            Esto es una simulación en la interfaz de usuario de React.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default App;
