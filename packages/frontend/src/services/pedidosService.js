import axios from 'axios'

const BASE_URL = process.env.REACT_APP_BASE_URL || 'http://localhost:8000';


export const obtenerHistorialPedidos = async (pagina = 1, limite = 4) => {
    const token = localStorage.getItem("authToken");
    if(!token) throw new Error("Usuario no autenticado");

    const endpoint = `${BASE_URL}/pedidos`;

    try{
        const respuesta = await axios.get(endpoint, {
            params: {
                page: pagina,
                limit: limite
            },
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });

        return respuesta.data;
    } catch (error){
       console.error("Error al obtener el historial de pedidos:", error);
        if (error.response && error.response.status === 400) {
            throw new Error(error.response.data.error || 'Fallo al listar pedidos.');
        }
        throw new Error('No se pudo establecer conexión con el servidor.');
    }
    
}

export const obtenerDetallePedido = async (idPedido) => {

    const endpoint = `${BASE_URL}/pedidos/${idPedido}`;

    try{
        const respuesta = await axios.get(endpoint);
        return respuesta.data;
    } catch (error){
        console.error(`Error al obtener detalle del pedido ${idPedido}:`, error);
        if (error.response && error.response.status === 404){
            throw new Error(`Pedido ${idPedido} no encontrado`);
        }
        throw new Error('No se pudo obtener el detalle del pedido.');
    }
}

export const cancelarPedido = async (idPedido, motivo = "Cancelado por comprador") => { //después agregar funcionalidad para ingresar motivo y que aparezca ahí/se le notifique al vendedor
    
    const endpoint = `${BASE_URL}/pedidos/${idPedido}/CANCELADO`;

    try{
        const respuesta = await axios.put(endpoint, {motivo: motivo});
        return respuesta.data; //pedido actualizado
    } catch (error){
        console.error(`Error al cancelar el pedido ${idPedido}:`, error);
        if (error.response && error.response.status === 404) {
            throw new Error("El pedido ya fue enviado o entregado y no se puede cancelar.");
        }
    throw new Error('Fallo al intentar cancelar el pedido.');
    }
}

export const cambiarEstadoPedido = async (pedidoId, estado, motivo) => {

    const endpoint = `${BASE_URL}/pedidos/${pedidoId}/${estado}`;

    try{
        const respuesta = await axios.put(endpoint, {motivo: motivo});
        return respuesta.data;
    } catch (error){
        console.error(`Error al actualizar el estado del pedido ${pedidoId}:`, error);
    }

}

export const crearPedido = async (datosPedido) => {

    const token = localStorage.getItem("authToken");
    if(!token) throw new Error("Usuario no autenticado");
    const endpoint = `${BASE_URL}/pedidos`;

    try{
        const respuesta = await axios.post(endpoint, datosPedido, {
            headers: {
                'Authorization': `Bearer ${token}`,
            }
        });
        return respuesta.data;
    } catch (error){
        console.error("Error al crear el pedido:", error);
        throw new Error('Fallo al crear el pedido.');
    }
}