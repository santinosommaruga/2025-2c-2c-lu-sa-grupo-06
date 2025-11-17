import React, { createContext, useState, useContext, useEffect } from 'react';
import { jwtDecode } from 'jwt-decode'; 
import { loginUsuario } from '../services/usuariosService'; 
import { useCartContext } from './cartContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(null);
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const { limpiarCarrito } = useCartContext();

    useEffect(() => {
        const tokenGuardado = localStorage.getItem('authToken');

        if (tokenGuardado) {
            try {
                const userData = jwtDecode(tokenGuardado);
                
                const esExpirado = userData.exp * 1000 < Date.now();

                if (!esExpirado) {
                    setToken(tokenGuardado);
                    setUser(userData); 
                    setIsAuthenticated(true);
                } else {
                    localStorage.removeItem('authToken');
                }
            } catch (error) {
                localStorage.removeItem('authToken');
            }
        }
        setIsLoading(false);
    }, []); 

    const login = async (email, password) => {
        try {
            const data = await loginUsuario(email, password);
            const token = data.token;
            const userData = jwtDecode(token);

            localStorage.setItem('authToken', token);
            setToken(token);
            setUser(userData);
            setIsAuthenticated(true);

        } catch (error) {
            throw error;
        }
    };

    const logout = () => {
        localStorage.removeItem('authToken');
        setToken(null);
        setUser(null);
        setIsAuthenticated(false);
        limpiarCarrito();
    };

    const value = {
        token,
        user,
        isAuthenticated,
        isLoading,
        login, 
        logout 
    };

    if (isLoading) {
        return <div>Cargando...</div>; 
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};