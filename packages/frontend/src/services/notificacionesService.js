import { notificaciones } from "../mockdata/notificaciones";
const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000';
const ID_USUARIO_ACTUAL = '68e44a72aa1d2f4b954609ed' //Esto está re hardcodeado, pero no sé si vamos a implementar ahora lo de los usuarios o no (o si cambia la route del Get notif)

export const getProductsSlowly = () => new Promise((resolve) => {
  setTimeout(() => {
    resolve(notificaciones)
  }, 1000)
})

/**
 * Función para obtener notificaciones con filtrado de leídas/no leídas.
 * @param {string} filtro - 'todas' | 'leidas' | 'noLeidas'
 */

export const obtenerNotificaciones = async (filtro) => {
    const endpoint = `${BASE_URL}/notificaciones/usuario/${ID_USUARIO_ACTUAL}`;
    let queryString = '';

    if (filtro === 'leidas') {
        queryString = '?leidas=true';
    } else if (filtro === 'noLeidas') {
        queryString = '?leidas=false';
    }

    try {
        const response = await fetch(endpoint + queryString);
        
        // 1. Manejar 204 (No Content)
        if (response.status === 204) {
            console.log("No hay notificaciones para el usuario.");
            return [];
        }
        
        // 2. Manejar fallos 4xx/5xx (que no lanzan error en el catch con fetch)
        if (!response.ok) {
            // Puedes intentar leer el body si el error tiene un body JSON
            const errorBody = await response.json().catch(() => ({}));
            console.error(`Error ${response.status}:`, errorBody.error);
            throw new Error(`Fallo en la petición: ${response.status}`);
        }
        
        // 3. Leer el JSON del body
        const responseJson = await response.json();
        
        // 4. Devolver la propiedad 'data' del JSON, que contiene el array de notificaciones
        // (Tu backend devuelve: { data: [...] })
        return responseJson.data; 

    } catch (error) {
        // Este catch solo atrapará errores de red, DNS o si falla response.json()
        console.error("Error crítico de red o parsing:", error);
        // Si el problema es que response.json() falla por 204, ya lo manejamos arriba.
        throw new Error('No se pudieron obtener las notificaciones.');
    }
};

/**
 * Función para marcar una notificación como leída.
 * @param {string} idNotificacion
 */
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