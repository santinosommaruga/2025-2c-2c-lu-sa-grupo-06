import React from "react";
import "./formularioLogin.css";
import { TextField } from "@mui/material";
import { useState } from "react";


const FormularioSignUp = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [nombre, setNombre] = useState("");
    const [apellido, setApellido] = useState("");
    const [telefono, setTelefono] = useState("");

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
                                />
                            </div>
                            
                            <div className="input-group">
                                <input
                                    type="email"
                                    placeholder="Correo Electrónico"
                                    value={email}
                                    onChange={(e) => {setEmail(e.target.value)}}
                                    required
                                />
                            </div>
        
                            <div className="input-group">
                                <input
                                    type="password"
                                    placeholder="Contraseña"
                                    value={password}
                                    onChange={(e) =>{setPassword(e.target.value)}}
                                    required
                                />
                            </div>

                            <button type="submit" className="login-button">
                                Crear
                            </button>
                            
                            <div className="volver">
                                <a href="/">Volver al inicio</a>
                    </div>
                        </form>
                    </div>
                </div>
                </>
            );
    
}

export default FormularioSignUp;