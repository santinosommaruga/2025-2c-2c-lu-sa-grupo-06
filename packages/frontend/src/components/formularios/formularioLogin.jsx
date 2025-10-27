import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import "./formulario.css";

const Login = () => {
    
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
                            aria-required="true"
                            aria-label="Correo Electrónico"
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
                            aria-required="true"
                            aria-label="Contraseña"
                        />
                    </div>
                    
                    <button type="submit" className="login-button" aria-label="Entrar a tu cuenta">
                        Entrar
                    </button>
                    
                    <div className="login-links">
                        <p className="no-account">¿No tienes cuenta?</p> <a href="/signup" aria-label="Ir a la página de registro">Regístrate</a>
                    </div>

                </form>
            </div>
        </div>
    );
};

export default Login;