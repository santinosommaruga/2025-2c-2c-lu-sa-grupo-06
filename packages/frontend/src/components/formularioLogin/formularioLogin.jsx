import React from 'react';
import { TextField, Card, CardContent, Typography, Button } from '@mui/material'; // 👈 Importamos Card, CardContent, Typography, Button
import { Flex } from 'antd'; // AntD Flex se mantiene, pero lo movemos o ajustamos
import "./formularioLogin.css";

export default function FormularioLogin() {
    return (
        <Flex justify="center" align="middle" style={{ height: '50vh', marginBottom: 50, marginTop: 50 }}> 
            <Card sx={{ 
                minWidth: 300,        
                maxWidth: 400,        
                padding: 2            
            }}>
                <CardContent>
                    <Typography variant="h5" component="div" align="center" sx={{ mb: 2 }}>
                        Iniciar Sesión
                    </Typography>
                    <form>
                        <TextField
                            label="Correo Electrónico" 
                            required 
                            fullWidth 
                            margin="normal" 
                            type="email" 
                            name="email"
                        />
                        
                        <TextField
                            label="Contraseña" 
                            required 
                            fullWidth 
                            margin="normal" 
                            type="password" 
                            name="password" 
                        />

                        <Button
                            type="submit"
                            variant="contained"
                            color="primary"
                            fullWidth
                            sx={{ mt: 3 }} 
                        >
                            Entrar
                        </Button>

                    </form>
                    <a href="/signup" className="crear-cuenta"> Crear cuenta </a>

                </CardContent>
            </Card>
            
        </Flex>
    );
}