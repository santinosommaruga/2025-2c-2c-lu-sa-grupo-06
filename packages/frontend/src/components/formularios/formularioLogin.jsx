import React, { useState } from 'react';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa'; // Iconos útiles 
import "./formularioLogin.css";

const Login = () => {
    // 1. Estados para manejar los datos del formulario
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // 2. Función que se ejecuta al enviar el formulario
    const handleSubmit = (e) => {
        e.preventDefault();
        // Lógica de autenticación:
        console.log('Intento de inicio de sesión con:', { email, password });
        // Aquí llamarías a tu API o servicio de autenticación.
        
        // Simulación de éxito/fracaso
        if (email === "test@ejemplo.com" && password === "1234") {
            alert("¡Inicio de sesión exitoso!");
            // Redirigir al usuario (usar useNavigate de 'react-router-dom' en una app real)
        } else {
            alert("Credenciales incorrectas. Inténtalo de nuevo.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                
                <h2 className="login-title">Inicia sesión aquí</h2>
                
                <form onSubmit={handleSubmit} className="login-form">
                    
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