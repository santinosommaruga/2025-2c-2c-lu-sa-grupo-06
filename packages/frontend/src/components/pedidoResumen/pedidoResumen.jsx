import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaCalendarAlt, FaDollarSign, FaCircle, FaStore, FaEye } from 'react-icons/fa';
import './pedidoResumen.css'; 


const PedidoResumen = ({ pedido, numeroPedido, getEstadoClass, getSimboloMoneda, formatDate }) => {
    const navigate = useNavigate();

    const handleVerDetalle = (idPedido) => {
        navigate(`/perfil/historial-pedidos/${idPedido}`); 
    };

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
                {/* creo que acá hay que arreglar algo, porque el controller de pedido mepa que lo acotamos y no devuelve el vendedor */}
                <p><FaCalendarAlt /> Fecha: <span>{formatDate(pedido.fecha)}</span></p>
                <p><FaDollarSign /> Total: <span>{getSimboloMoneda(pedido.monedaPedido)} {pedido.total.toFixed(2)}</span></p>
            </div>

            <div className="card-actions">
                <button 
                    className="btn-ver-detalle" 
                    onClick={() => handleVerDetalle(pedido.id)}
                    aria-label={`Ver detalles del pedido #${numeroPedido}`}
                >
                    <FaEye /> Ver Detalle
                </button>
            </div>
        </div>
    );
};

export default PedidoResumen;