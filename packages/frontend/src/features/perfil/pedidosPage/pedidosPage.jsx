import React, { useState, useEffect } from 'react';
import './pedidosPage.css'; 
import { FaCircle } from 'react-icons/fa';
import { Flex, Skeleton } from 'antd';
import PedidoResumen from '../../../components/pedidoResumen/pedidoResumen';
import * as PedidosService from '../../../services/pedidosService';
import { useAuth } from '../../../context/authContext';

  const getEstadoClass = (estado) => {
        switch (estado) {
            case 'ENTREGADO': return 'estado-entregado';
            case 'PENDIENTE': return 'estado-pendiente';
            case 'ENVIADO': return 'estado-enviado';
            case 'CANCELADO': return 'estado-cancelado';
            case 'CONFIRMADO': return 'estado-confirmado';
            case 'EN_PREPARACION': return 'estado-en-preparacion';
            default: return '';
        }
    };

    const estadoSiguienteVendedor = (estadoActual) => {
        switch (estadoActual) {
        case 'PENDIENTE': return { estado: 'CONFIRMADO', etiqueta: 'Confirmar', motivo: 'Pedido confirmado' };
        case 'CONFIRMADO': return { estado: 'EN_PREPARACION', etiqueta: 'En Preparación', motivo: 'Iniciando preparación...' };
        case 'EN_PREPARACION': return { estado: 'ENVIADO', etiqueta: 'Marcar Enviado', motivo: 'Pedido despachado y en camino' };
        case 'ENVIADO': return { estado: 'ENTREGADO', etiqueta: 'Marcar Entregado', motivo: 'Pedido entregado al comprador' };
        default: return null;
        }
    };

    const formatDate = (isoString) => {
        if (!isoString) return '';
        const date = new Date(isoString);
        return date.toLocaleDateString('es-AR') + ' ' + date.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
    };

    const getSimboloMoneda = (moneda) => {
        switch(moneda) {
            case 'REAL': return 'R$';
            case 'PESO_ARG': return '$';
            case 'DOLAR_USA': return 'U$S';
        }
    }

const PedidosPage = () => {
    const { user } = useAuth();
    const [pedidos, setPedidos] = useState([]);
    const [paginaActual, setPaginaActual] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [cargando, setCargando] = useState(true);

    const isVendedor = user?.tipo === "VENDEDOR";
    const tituloPagina = isVendedor ? "Gestionar Pedidos" : "Historial de Pedidos";
    const pedidosPorPagina = 4; //creo que lo tengo que cambiar 

    // para el vwendedor, los cambios de estado se hacen directamente desde esta lista, para + dinamismo
    const handleCambiarEstado = async (pedidoId, siguienteEstado) => {
        if (window.confirm(`¿Seguro que quieres actualizar el pedido ${pedidoId} a ${siguienteEstado.estado}`)){
            try {
                await PedidosService.cambiarEstadoPedido(pedidoId, siguienteEstado.estado, siguienteEstado.motivo);
                cargarPedidos(paginaActual);
            } catch(error){
                alert(`Error al actualizar estado: ${error.message}`);
            }
        }
    };

    const cargarPedidos = async (pagina) => {
        setCargando(true);
        try{
            const data = await PedidosService.obtenerHistorialPedidos(pagina, pedidosPorPagina);
            setPedidos(data.pedidos || []);
            setTotalPaginas(data.totalPaginas || 1);
        } catch(error) {
            console.error("Error al cargar el historial de pedidos:", error);
            setPedidos([]);
            setTotalPaginas(1);
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
       cargarPedidos(paginaActual);
    }, [paginaActual]);

    const handlePageChange = (nuevaPagina) => {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            setPaginaActual(nuevaPagina);
        }
    };

    
    if (cargando) {
        return (
            <div className="historial-pedidos-page">
                <h2> {tituloPagina} </h2>
                <div className="pedidos-list">
                    <Flex gap="large" wrap="wrap" justify="center" className="skeleton-container-pedidos">
                        {/* Renderiza un esqueleto por cada pedido esperado en la página */}
                        {Array(pedidosPorPagina).fill(0).map((_, i) => (
                            <div key={i} className="pedido-card-skeleton">
                                <Skeleton 
                                    active 
                                    paragraph={{ rows: 5, width: ['60%', '80%', '100%', '70%', '50%'] }} 
                                    loading={true} 
                                    title={{ width: '100%' }}
                                />
                            </div>
                        ))}
                    </Flex>
                </div>
            </div>
        );
    }

    return (
        <div className="historial-pedidos-page">
            <h2> {tituloPagina} </h2>

            {cargando ? (
                <p className="loading-message">Cargando pedidos...</p>
            ) : pedidos.length === 0 ? (
                <p className="no-pedidos-message">No tienes pedidos en tu historial.</p>
            ) : (
                <div className="pedidos-list" role='list'>
                    {pedidos.map((pedido, index) => {
                        const siguientePaso = isVendedor ? estadoSiguienteVendedor(pedido.estado) : null;
                        return (
                        <PedidoResumen key={pedido.id}
                                       pedido={pedido}
                                       numeroPedido={(paginaActual - 1) * pedidosPorPagina + index + 1} 

                                       pedidoId={pedido.id}
                                       isVendedor={isVendedor}
                                       siguienteEstado={siguientePaso}
                                       onCambiarEstado={handleCambiarEstado} 

                                       getEstadoClass={getEstadoClass}
                                       getSimboloMoneda={getSimboloMoneda}
                                       formatDate={formatDate}
                        />    
                    )})}
                </div>
            )}

            
            {!cargando && totalPaginas > 1 && (
                <div className="paginacion" role='navigation' aria-label='Navegación del historial de pedidos'>
                    <button onClick={() => handlePageChange(paginaActual - 1)} disabled={paginaActual === 1} aria-disabled={paginaActual === 1} aria-label='Página anterior'>
                        Anterior
                    </button>
                    <span>Página {paginaActual} de {totalPaginas}</span>
                    <button onClick={() => handlePageChange(paginaActual + 1)} disabled={paginaActual === totalPaginas} aria-disabled={paginaActual === totalPaginas} aria-label='Página siguiente'>
                        Siguiente
                    </button>
                </div>
            )}
        </div>
    );
};

export default PedidosPage;