// import React from 'react';
// import { TextField, Card, CardContent, Typography, Button } from '@mui/material'; // 👈 Importamos Card, CardContent, Typography, Button
// import { Flex } from 'antd'; // AntD Flex se mantiene, pero lo movemos o ajustamos
// import "./formularioLogin.css";

// export default function FormularioLogin() {
//     return (
//         <Flex justify="center" align="middle" style={{ height: '50vh', marginBottom: 50, marginTop: 50 }}> 
//             <Card sx={{ 
//                 minWidth: 300,        
//                 maxWidth: 400,        
//                 padding: 2            
//             }}>
//                 <CardContent>
//                     <Typography variant="h5" component="div" align="center" sx={{ mb: 2 }}>
//                         Iniciar Sesión
//                     </Typography>
//                     <form>
//                         <TextField
//                             label="Correo Electrónico" 
//                             required 
//                             fullWidth 
//                             margin="normal" 
//                             type="email" 
//                             name="email"
//                         />
                        
//                         <TextField
//                             label="Contraseña" 
//                             required 
//                             fullWidth 
//                             margin="normal" 
//                             type="password" 
//                             name="password" 
//                         />

//                         <Button
//                             type="submit"
//                             variant="contained"
//                             color="primary"
//                             fullWidth
//                             sx={{ mt: 3 }} 
//                         >
//                             Entrar
//                         </Button>

//                     </form>
//                     <a href="/signup" className="crear-cuenta"> Crear cuenta </a>

//                 </CardContent>
//             </Card>
            
//         </Flex>
//     );
// }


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