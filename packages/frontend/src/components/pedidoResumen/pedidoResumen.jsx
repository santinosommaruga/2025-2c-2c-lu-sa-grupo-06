import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaDollarSign, FaCircle, FaStore, FaEye, FaCheck, FaTimes } from 'react-icons/fa';
import './pedidoResumen.css'; 


const PedidoResumen = ({
    pedido,
    pedidoId, 
    numeroPedido, 
    getEstadoClass, 
    getSimboloMoneda, 
    formatDate,
    isVendedor,
    siguienteEstado,
    onCambiarEstado
 }) => {
    const navigate = useNavigate();

    //para que el comprador vea el detalle/pueda cancelar
    const handleVerDetalle = (idPedido) => {
        navigate(`/perfil/historial-pedidos/${idPedido}`); 
    };

    const isGestionFinalizada = pedido.estado === "ENTREGADO" || pedido.estado === "CANCELADO";

    return (
        <div className="pedido-card-resumen" role="listitem">
            <div className="card-header">
                <h3>Pedido #{numeroPedido}</h3> 
                
                <span className={`pedido-estado ${getEstadoClass(pedido.estado)}`} aria-label={`Estado: ${pedido.estado}`}>
                    <FaCircle size={8} /> {pedido.estado}
                </span>
            </div>
            
            <div className="card-info">
                <p><FaStore /> Vendedor: <span>{pedido.nombreVendedor || 'Vendedor Desconocido'}</span></p> 
                <p><FaCalendarAlt /> Fecha: <span>{formatDate(pedido.fecha)}</span></p>
                <p><FaDollarSign /> Total: <span>{getSimboloMoneda(pedido.monedaPedido)} {pedido.total.toFixed(2)}</span></p>
            </div>

            <div className="card-actions">
                {isVendedor && (
                    <>
                    {siguienteEstado ? (
                    <button
                        className="btn-accion-vendedor"
                        onClick={() => onCambiarEstado(pedidoId, siguienteEstado)}
                        aria-label={`Actualizar pedido #${numeroPedido} a ${siguienteEstado.etiqueta}`}
                    >
                        <FaCheck /> {siguienteEstado.etiqueta}
                    </button>    
                ) : (
                    isGestionFinalizada && (
                    <span className='estado-finalizado'>Gestión Finalizada</span>
                    )
                )}    
                <button 
                    className="btn-ver-detalle" 
                    onClick={() => handleVerDetalle(pedido.id)}
                    aria-label={`Ver detalles del pedido #${numeroPedido}`}
                >
                    <FaEye /> Ver Detalle
                </button>
                </>
                )}

                {!isVendedor && (
                    <button
                        className='btn-ver-detalle'
                        onClick={() => handleVerDetalle(pedido.id)}
                    >
                        <FaEye /> Ver Detalle
                    </button>    
                )} 
            </div>
        </div>
    );
};

export default PedidoResumen;