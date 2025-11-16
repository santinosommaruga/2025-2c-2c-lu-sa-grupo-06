import React, { useState, useRef } from 'react';
import {useNavigate} from 'react-router-dom';
import { FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import "./formulario.css";
import { useAuth } from '../../context/authContext';

const Login = () => {
    
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate(); 
    const popupErrorLogin = useRef(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await login(email, password);
            navigate('/');

        } catch (err) {
            // setError(err.message || 'Error en la autenticación');
            if(popupErrorLogin.current){
            popupErrorLogin.current.showModal();
          }
        }
    };


    return (
        <div className="login-container">
            <div className="login-box">
                
                <h2 className="login-title">Inicia sesión aquí</h2>
                
                <form className="login-form" onSubmit={handleSubmit}>
                    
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

                    {error && <p className="login-error-message">{error}</p>}
                    
                    <button type="submit" className="login-button" aria-label="Entrar a tu cuenta">
                        Entrar
                    </button>
                    
                    <div className="login-links">
                        <p className="no-account">¿No tienes cuenta?</p> <a href="/signup" aria-label="Ir a la página de registro">Regístrate</a>
                    </div>

                </form>

                <dialog className = "pop-up" id="error" ref={popupErrorLogin}>
                <p>Email o contraseña inválida. Por favor, inténtelo de nuevo</p>
                <form method="dialog">
                <button aria-label="cerrar alerta" className='btn-cerrar'>Cerrar</button>
                </form>
                </dialog>
    
            </div>
        </div>
    );
};

export default Login;