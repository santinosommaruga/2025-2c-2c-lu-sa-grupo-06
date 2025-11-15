const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000';

export const loginUsuario = async (email, password) => {
    const response = await fetch(`${BASE_URL}/usuarios/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password })
    });

    if (!response.ok) {
        throw new Error('Error en la autenticación');
    }

    const data = await response.json();
    return data;
};

export const registrarUsuario = async (userData) => {
    const response = await fetch(`${BASE_URL}/usuarios/register`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        // 1. Lee el cuerpo de la respuesta de error
        const errorData = await response.json(); 
        
        // 2. Lanza un error con el MENSAJE ESPECÍFICO del backend
        // (Esto hará que tu componente 'FormularioSignUp' lo muestre)
        throw new Error(errorData.message || 'Error en el registro');
    }

    const data = await response.json();
    return data;
};

export const obtenerPerfilUsuario = async (token) => {
    const response = await fetch(`${BASE_URL}/usuarios/perfil`, {
        method: 'GET',
        headers: {
            'Authorization': `Bearer ${token}`
        }
    });

    if (!response.ok) {
        throw new Error('Error al obtener el perfil del usuario');
    }

    const data = await response.json();
    return data;
};

export const actualizarPerfilUsuario = async (token, perfilActualizado) => {
    const response = await fetch(`${BASE_URL}/usuarios/perfil`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(perfilActualizado)
    });

    if (!response.ok) {
        const errorData = await response.json(); 
        throw new Error(errorData.message || 'Error en el servidor');
    }

    const data = await response.json();
    return data;
};