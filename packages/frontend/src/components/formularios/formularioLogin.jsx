import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import "./formularioLogin.css";

const Login = () => {
    // 1. Estados para manejar los datos del formulario
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <div className="login-container">
            <div className="login-box">
                
                <h2 className="login-title">Inicia sesión aquí</h2>
                
                <form className="login-form">
                    
                    <div className="input-group">
                        <FaEnvelope className="input-icon" />
                        <input
                            type="email"
                            placeholder="Correo Electrónico"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="input-group">
                        <FaLock className="input-icon" />
                        <input
                            type="password"
                            placeholder="Contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    
                    <button type="submit" className="login-button">
                        Entrar
                    </button>
                    
                    <div className="login-links">
                        <p className="no-account">¿No tienes cuenta?</p> <a href="/signup">Regístrate</a>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Login;