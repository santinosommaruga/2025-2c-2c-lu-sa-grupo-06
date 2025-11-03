import React from "react";
import "./formulario.css";
import { TextField } from "@mui/material";
import { useState, useRef } from "react";


const FormularioSignUp = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [telefono, setTelefono] = useState("");
    const popupSignup = useRef(null);


    const crearCuenta = () => {
        if(popupSignup.current){
            popupSignup.current.showModal();
        }
    }

        return (<>
    <div className="login-container">
                    <div className="login-box">
                        
                        <h2 className="login-title">Creá tu cuenta</h2>
                        
                        <form onSubmit={null} className="login-form">
                            
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Nombre"
                                    value={nombre}
                                    onChange={(e)=>{setNombre(e.target.value)}
                                    }
                                    required
                                    aria-required="true"
                                    aria-label="Nombre"
                                />
                            </div>
                            
                            <div className="input-group">
                                <input
                                    type="text"
                                    placeholder="Apellido"
                                    value={apellido}
                                    onChange={(e)=>{setApellido(e.target.value)}
                                    }
                                    required
                                    aria-required="true"
                                    aria-label="Apellido"
                                />
                            </div>

                            <div className="input-group">
                                <input
                                    type="tel"
                                    placeholder="Número de Teléfono"
                                    value={telefono}
                                    onChange={(e) =>{setTelefono(e.target.value)}}
                                    required
                                    pattern="[\d\s\-\(\)]{7,15}" 
                                    aria-required="true"
                                    aria-label="Número de teléfono"
                                />
                            </div>
                            
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Correo Electrónico"
                                    value={email}
                                    onChange={(e) => {setEmail(e.target.value)}}
                                    required
                                    aria-label="Correo Electrónico"
                                    autoComplete="email"
                                />
                            </div>
        
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Contraseña"
                                    value={password}
                                    onChange={(e) =>{setPassword(e.target.value)}}
                                    required
                                    aria-required="true"
                                    aria-label="Contraseña"
                                />
                            </div>

                            <button type="submit" className="login-button" aria-label="Crear cuenta" onClick={crearCuenta}>
                                Crear
                            </button>
                            
                            <div className="volver">
                                <a href="/" aria-label="Volver a la página de inicio">Volver al inicio</a>
                    </div>
                        </form>
                    </div>

                    <dialog className = "pop-up" ref={popupSignup}>
                        <p>Cuenta creada correctamente!</p>
                        <form method="dialog">
                        <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                        </form>
                    </dialog>
                </div>
                </>
            );
    
}

export default FormularioSignUp; 