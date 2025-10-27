import React, { useState, useEffect } from 'react';
import './datosPersonalesPage.css'; 
import { FaEdit, FaSave, FaTimes } from 'react-icons/fa'; 

const datosUsuarioMock = {
    nombre: 'Luis',
    apellido: 'Rodríguez',
    email: 'luis.rodriguez@gmail.com',
    telefono: '1123456789',
    tipoUsuario: 'Vendedor',
};

const DatosPersonalesPage = () => {
    const [modoEdicion, setModoEdicion] = useState(false);
    const [datosPersonales, setDatosPersonales] = useState(datosUsuarioMock);
    const [datosOriginales, setDatosOriginales] = useState(datosUsuarioMock); 

    useEffect(() => {
       // después hay que integrar con el back
    }, []);

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setDatosPersonales(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleGuardar = () => {
        console.log("Guardando datos:", datosPersonales);
        setDatosOriginales(datosPersonales); 
        setModoEdicion(false);
    }; //mock para "guardar" los cambios

    const handleCancelar = () => {
        setDatosPersonales(datosOriginales); 
        setModoEdicion(false);
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('es-AR', { year: 'numeric', month: '2-digit', day: '2-digit' });
    };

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
                                value={datosPersonales.nombre}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.nombre}</p>
                        )}
                    </div>
                    <div className="datos-item">
                        <label>Email:</label>
                        {modoEdicion ? (
                            <input
                                type="email"
                                name="email"
                                value={datosPersonales.email}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.email}</p>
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
                                value={datosPersonales.telefono}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <p>{datosPersonales.telefono}</p>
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