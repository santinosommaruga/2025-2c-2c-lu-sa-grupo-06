import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './detallePedidoPage.css'; 
import { FaCalendarAlt, FaDollarSign, FaMapMarkerAlt, FaStore, FaTimes, FaUndo, FaCircle } from 'react-icons/fa';
import * as PedidosService from '../../../services/pedidosService';
import { useAuth } from '../../../context/authContext';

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

const DetallePedidoPage = () => {
    const { idPedido } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();

    const isComprador = user?.tipo === "COMPRADOR";

    const [pedido, setPedido] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mostrarMotivo, setMostrarMotivo] = useState(false);
    const [motivoCancelacion, setMotivoCancelacion] = useState('');

    // Estados que NO permiten la cancelación (no sé si también tienen que validarse acá)
    const estadosNoCancelables = ['ENVIADO', 'ENTREGADO', 'CANCELADO'];
    const puedeCancelar = pedido &&
                          !estadosNoCancelables.includes(pedido.estado.toUpperCase()) &&
                          isComprador;
    
    const handleCerrarMotivo = () => {
        setMotivoCancelacion('');
        setMostrarMotivo(false);
    };

    const confirmarCancelacion = async () => {
        if(motivoCancelacion.trim().length < 5){
            alert("Por favor, ingrese un motivo de cancelación de al menos 5 caracteres");
            return;
        }
        try{
            await PedidosService.cancelarPedido(idPedido, motivoCancelacion);
            alert("Pedido cancelado con éxito");
            navigate("/perfil/historial-pedidos");
        } catch(error){
            alert(`Error: ${error.message}`);
            console.error(error);
        }
    }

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
        setMostrarMotivo(true);
    };
    
    if (cargando) return <p>Cargando detalles del pedido...</p>;
    if (!pedido) return <div>Pedido {idPedido} no encontrado.</div>;
    
    //const direccionStr = `${pedido.direccionEntrega.calle.calle}, ${pedido.direccionEntrega.calle.altura}, ${pedido.direccionEntrega.ubicacion.ciudad} (${pedido.direccionEntrega.codigoPostal})`;
  
    return (
        <div className="detalle-pedido-page">
            <button className="btn-volver" onClick={() => navigate(-1)} aria-label="Volver al historial de pedidos">
                &larr; Volver al Historial
            </button>
            
            <h1 className="main-title-detalle">Detalle del Pedido #{pedido.id.split('-')[1]}</h1> 
            {/* tengo que ver si dejo ese id (creo que está bien que esté en la url), o en esa parte usar el nroPedido*/}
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
                    {/*<p><FaMapMarkerAlt /> Dirección de Envío: <span>{direccionStr}</span></p>*/}
                   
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

                    {mostrarMotivo && (
                        <div className='modal-motivo-cancelacion'>
                            <div className='modal-content'>
                                <h3>Ingresa el motivo de la cancelación</h3>
                                <textarea
                                    rows= "4"
                                    value={motivoCancelacion}
                                    onChange={(e)=> setMotivoCancelacion(e.target.value)}
                                    placeholder='Escribir al menos 5 caracteres...'
                                />
                                <div className='modal-actions'>
                                    <button onClick={confirmarCancelacion} className='btn-guardar-motivo' disabled={motivoCancelacion.trim().length < 5}>
                                        Confirmar Cancelación
                                    </button> 
                                     <button onClick={handleCerrarMotivo} className="btn-cancelar">
                                         Volver
                                    </button> 
                                </div>
                            </div>
                        </div>            
                    )}
                </div>
            
                <div className="detalle-items-timeline-card">
                    <h2>Productos</h2>
                    <ul className="detalle-items-lista">
                        {pedido.items?.map((item, index) => (
                            <li key={index}>
                                <span>{item.cantidad}x {item.titulo}</span>
                                <span>{getSimboloMoneda(item.monedaProducto)} {item.precioUnitario.toFixed(2)}</span>
                            </li>
                        ))}
                    </ul>
                    
                    <h2>Historial de Estados</h2>
                    <ul className="detalle-timeline">
                        {pedido.historialEstados?.map((h, index) => (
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