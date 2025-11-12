import { notificaciones } from "../mockdata/notificaciones";
import axios from 'axios';
const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000';
//const ID_USUARIO_ACTUAL = process.env.REACT_APP_ID_USUARIO_ACTUAL; //Esto está re hardcodeado, pero no sé si vamos a implementar ahora lo de los usuarios o no (o si cambia la route del Get notif)

export const getProductsSlowly = () => new Promise((resolve) => {
  setTimeout(() => {
    resolve(notificaciones)
  }, 1000)
})


export const obtenerNotificaciones = async (filtro) => {  // 'todas' | 'leidas' | 'noLeidas'
    const token = localStorage.getItem('authToken');
    if(!token) throw new Error("Usuario no autenticado");

    const endpoint = `${BASE_URL}/notificaciones`;
    let queryString = '';

    if (filtro === 'leidas') {
        queryString = '?leidas=true';
    } else if (filtro === 'noLeidas') {
        queryString = '?leidas=false';
    }

    try {
        const response = await axios.get(endpoint + queryString, {
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });
        
        if (response.status === 204) {
            console.log("No hay notificaciones para el usuario.");
            return [];
        }
        
        if (!response.ok) {
            // Puedes intentar leer el body si el error tiene un body JSON
            const errorBody = await response.json().catch(() => ({}));
            console.error(`Error ${response.status}:`, errorBody.error);
            throw new Error(`Fallo en la petición: ${response.status}`);
        }
        
        const responseJson = await response.json();
        
        return responseJson.data; 

    } catch (error) {
        console.error("Error crítico de red o parsing:", error);
        throw new Error('No se pudieron obtener las notificaciones.');
    }
};


export const marcarComoLeida = async (idNotificacion) => {
    const endpoint = `${BASE_URL}/notificaciones/leida/${idNotificacion}`; 
    
    try {
        const response = await fetch(endpoint, {method: 'PATCH'}); 
        
        // El backend devuelve la notificación actualizada
        return await response.json(); 
        
    } catch (error) {
        console.error(`Error al marcar ${idNotificacion} como leída:`, error);
        throw new Error('No se pudo marcar la notificación.');
    }
};