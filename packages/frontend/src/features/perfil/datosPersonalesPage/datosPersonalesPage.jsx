import React, { useState, useEffect } from 'react';
import './datosPersonalesPage.css'; 
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa'; 
import { obtenerPerfilUsuario, actualizarPerfilUsuario } from '../../../services/usuariosService';


const DatosPersonalesPage = () => {
    const [modoEdicion, setModoEdicion] = useState(false);
    const [datosPersonales, setDatosPersonales] = useState(null);
    const [datosOriginales, setDatosOriginales] = useState(null); 
    const [cargando, setCargando] = useState(true); 
    const [error, setError] = useState(null); 


    useEffect(() => {
       const obtenerPerfil = async () => {
           try {
               const token = localStorage.getItem('authToken');
               if (token) {
                   const perfil = await obtenerPerfilUsuario(token);
                   console.log('Perfil obtenido:', perfil);
                   setDatosPersonales(perfil);
                   setDatosOriginales(perfil);
               }
           } catch (error) {
                console.error('Error al obtener el perfil del usuario:', error);
                setError('No se pudieron cargar los datos. Intente más tarde.');
            } finally {
                setCargando(false);
            }
       };
       obtenerPerfil();
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        const valorInput = type === 'checkbox' ? checked : value;

        setDatosPersonales(prev => ({
            ...prev,
            usuario: { 
                ...prev.usuario,
                [name]: valorInput 
            }
        }));
    };

    const handleGuardar = async () => {
        console.log("Guardando datos:", datosPersonales);
        
        try {
            const token = localStorage.getItem('authToken');
            const datosAActualizar = {
                nombre: datosPersonales.usuario.nombre,
                email: datosPersonales.usuario.email,
                telefono: datosPersonales.usuario.telefono
            };

            if (!datosPersonales.usuario.nombre || typeof datosPersonales.usuario.nombre !== 'string' || datosPersonales.usuario.nombre.trim() === '') {
                setError('El nombre es obligatorio y debe ser un texto.');
                return; 
            }

            if (!datosPersonales.usuario.email || typeof datosPersonales.usuario.email !== 'string' || !datosPersonales.usuario.email.includes('@')) {
                setError('Por favor, ingrese un email válido (debe contener "@").');
                return; 
            }
            if (datosPersonales.usuario.telefono && !/^\d{10}$/.test(datosPersonales.usuario.telefono)) {
                setError('El teléfono debe contener exactamente 10 dígitos numéricos.');
                return; 
            }
            const perfilActualizado = await actualizarPerfilUsuario(token, datosAActualizar);
            setDatosOriginales(perfilActualizado);
            setDatosPersonales(perfilActualizado);
            setModoEdicion(false);
        } catch (error) {
            console.error("Error al guardar:", error);
            if (error.message) {
                setError(error.message);
            } else {
                setError("No se pudo guardar. Intente de nuevo.");
            }
        }
    }

    const handleCancelar = () => {
        setDatosPersonales(datosOriginales); 
        setModoEdicion(false);
    };


    if (cargando) {
        return <div className="datos-personales-page"><p>Cargando datos...</p></div>;
    }

    if (error) {
        return <div className="datos-personales-page"><p style={{ color: 'red' }}>{error}</p></div>;
    }

    if (!datosPersonales || !datosPersonales.usuario) {
         return <div className="datos-personales-page"><p>No se encontraron datos del usuario.</p></div>;
    }

    return (
        <div className="datos-personales-page">
            <h2>Mis Datos Personales</h2>
            <div className="datos-card">
                <div className="datos-row">
                    <div className="datos-item">
                        <label>Nombre:</label>
                        {modoEdicion ? (
                            <input
                                type="text"
                                name="nombre"
                                value={datosPersonales.usuario.nombre}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.usuario.nombre}</p>
                        )}
                    </div>
                    <div className="datos-item">
                        <label>Email:</label>
                        {modoEdicion ? (
                            <input
                                type="email"
                                name="email"
                                value={datosPersonales.usuario.email}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.usuario.email}</p>
                        )}
                    </div>
                </div>

                <div className="datos-row">
                    <div className="datos-item">
                        <label>Teléfono:</label>
                        {modoEdicion ? (
                            <input
                                type="tel"
                                name="telefono"
                                value={datosPersonales.usuario.telefono}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.usuario.telefono}</p>
                        )}
                    </div>
                </div>

                <div className="datos-actions">
                    {modoEdicion ? (
                        <>
                            <button className="btn-guardar" onClick={handleGuardar} aria-label='Guardar cambios'>
                                <FaSave /> Guardar
                            </button>
                            <button className="btn-cancelar" onClick={handleCancelar} aria-label='Cancelar cambios'>
                                <FaTimes /> Cancelar
                            </button>
                        </>
                    ) : (
                        <button className="btn-editar" onClick={() => setModoEdicion(true)} aria-label='Editar datos'>
                            <FaEdit /> Editar
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DatosPersonalesPage;