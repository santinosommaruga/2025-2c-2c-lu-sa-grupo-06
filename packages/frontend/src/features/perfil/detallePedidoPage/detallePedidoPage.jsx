import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './detallePedidoPage.css'; 
import { FaCalendarAlt, FaDollarSign, FaMapMarkerAlt, FaStore, FaTimes, FaUndo, FaCircle } from 'react-icons/fa';
import * as PedidosService from '../../../services/pedidosService';

const getSimboloMoneda = (moneda) => {
    switch(moneda) {
        case 'REAL': return 'R$';
        case 'PESO_ARG': return '$';
        case 'DOLAR_USA': return 'U$S';
        default: return '$';
    }
}
const formatDate = (isoString) => isoString ? new Date(isoString).toLocaleDateString('es-AR', { year: 'numeric', month: 'short', day: '2-digit', hour: '2-digit', minute: '2-digit' }) : 'N/A';
const getEstadoClass = (estado) => estado ? `estado-${estado.toLowerCase().replace(/\s/g, '-')}` : '';

/*const pedidoCompletoMock = {
    id: '68e45345621ed560284518b',
    nombreVendedor: 'Luis',
    fecha: '2023-11-01T10:00:00.000Z',
    estado: 'Confirmado', 
    total: 100.00,
    monedaPedido: 'REAL',
    direccion: { calle: 'Av. Libertador', altura: '500', ciudad: 'CABA', codigoPostal: 'C1000' },
    historialEstados: [
        { estado: 'Pendiente', fecha: '2023-10-25T14:30:00.000Z' },
        { estado: 'Confirmado', fecha: '2023-10-25T15:00:00.000Z' }
    ],
    items: [
        { titulo: 'Remera', cantidad: 1, precioUnitario: 1200, monedaProducto: 'REAL' },
        { titulo: 'Pantalón', cantidad: 1, precioUnitario: 50, monedaProducto: 'REAL' },
    ],
};*/

const DetallePedidoPage = () => {
    const { idPedido } = useParams();
    const navigate = useNavigate();

    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);

    // Estados que NO permiten la cancelación (no sé si también tienen que validarse acá)
    const estadosNoCancelables = ['Enviado', 'Entregado', 'Cancelado'];
    const puedeCancelar = pedido && !estadosNoCancelables.includes(pedido.estado);
    
    const cargarDetalle = async () => {
        setCargando(true);
        try{
            const data = await PedidosService.obtenerDetallePedido(idPedido);
            setPedido(data);
        } catch(error){
            console.error('Error cargando detalle:', error);
            setPedido(null);
        } finally{
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarDetalle();
    }, [idPedido]);

    const handleCancelarPedido = async () => {
        if (window.confirm(`¿Seguro que deseas CANCELAR el pedido #${idPedido}? Esta acción es irreversible.`)) {
            try{
                await PedidosService.cancelarPedido(idPedido);

                alert("Pedido cancelado con éxito");
                navigate("/perfil/historial-pedidos");
            } catch(error){
                alert(`Error: ${error.message}`);
                console.error(error);
            }
           
        }
    };
    
    if (cargando) return <p>Cargando detalles del pedido...</p>;
    if (!pedido) return <div>Pedido {idPedido} no encontrado.</div>;
    
    const direccionStr = `${pedido.direccionEntrega.calle}, ${pedido.direccionEntrega.ubicacion} (${pedido.direccionEntrega.codigoPostal})`;
    //creo q tengo que actualizar las direccciones
    return (
        <div className="detalle-pedido-page">
            <button className="btn-volver" onClick={() => navigate(-1)} aria-label="Volver al historial de pedidos">
                &larr; Volver al Historial
            </button>
            
            <h1 className="main-title-detalle">Detalle del Pedido #{pedido.id.split('-')[1]}</h1>
            
            <div className="detalle-secciones">
                
                <div className="detalle-info-card">
                    <h2>Resumen y Estado</h2>
                    <p><FaStore /> Vendedor: <span>{pedido.nombreVendedor}</span></p>
                    <p><FaCalendarAlt /> Fecha de Compra: <span>{formatDate(pedido.fecha)}</span></p>
                    
                    <div className="estado-display">
                        <FaCircle size={10} />
                        <span className={`estado-badge ${getEstadoClass(pedido.estado)}`}>
                            {pedido.estado}
                        </span>
                    </div>

                    <p><FaDollarSign /> Total Pagado: <span>{getSimboloMoneda(pedido.monedaPedido)} {pedido.total.toFixed(2)}</span></p>
                    <p><FaMapMarkerAlt /> Dirección de Envío: <span>{direccionStr}</span></p>
                   
                    <div className="detalle-actions">
                        {puedeCancelar && (
                            <button className="btn-cancelar-pedido-detalle" onClick={handleCancelarPedido}>
                                <FaTimes /> Cancelar Pedido
                            </button>
                        )}
                        
                        {pedido.estado === 'Entregado' && (
                            <button className="btn-opcional"><FaUndo /> Repetir Pedido</button>
                        )}
                    </div>
                </div>
            
                <div className="detalle-items-timeline-card">
                    <h2>Productos</h2>
                    <ul className="detalle-items-lista">
                        {pedido.items.map((item, index) => (
                            <li key={index}>
                                <span>{item.cantidad}x {item.titulo}</span>
                                <span>{getSimboloMoneda(item.monedaProducto)} {item.precioUnitario.toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <h2>Historial de Estados</h2>
                    <ul className="detalle-timeline">
                        {pedido.historialEstados.map((h, index) => (
                            <li key={index}>
                                <strong>{h.estado}</strong>: {formatDate(h.fecha)}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DetallePedidoPage;