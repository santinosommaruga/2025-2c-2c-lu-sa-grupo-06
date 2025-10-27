import React, { useState, useEffect } from 'react';
import './historialPedidosPage.css'; // Crea este archivo CSS
import { FaShoppingCart, FaCalendarAlt, FaDollarSign, FaCircle } from 'react-icons/fa';
import { Flex, Skeleton } from 'antd';

// Simulación de datos de pedidos 
const pedidosMock = {
    pagina: 1,
    porPagina: 4,
    totalPaginas: 2,
    totalPedidos: 6,
    data: [
        {
            id: '68e453457621ed560284518b',
            comprador: 'user-123',
            nombreComprador: 'carlos',
            items: [
                { productoID: 'prod-001', titulo: 'Remera', cantidad: 1, precioUnitario: 1200, monedaProducto: 'REAL', idItemPedido: 'item-1' },
                { productoID: 'prod-005', titulo: 'Pantalón', cantidad: 1, precioUnitario: 50, monedaProducto: 'REAL', idItemPedido: 'item-2' },
            ],
            monedaPedido: 'REAL',
            estado: 'Entregado',
            fecha: '2023-10-25T14:30:00.000Z',
            total: 1250,
        },
        {
            id: '68e45345621ed560284518b',
            comprador: 'user-123',
            nombreComprador: 'Carlos',
            items: [
                { productoID: 'prod-002', titulo: 'Remera', cantidad: 1, precioUnitario: 100, monedaProducto: 'REAL', idItemPedido: 'item-3' },
            ],
            monedaPedido: 'REAL',
            estado: 'Confirmado',
            fecha: '2023-11-01T10:00:00.000Z',
            total: 100,
        },
         {
            id: '68e453457621ed560284517b',
            comprador: 'user-123',
            nombreComprador: 'Carlos',
            items: [
                { productoID: 'prod-002', titulo: 'Remera', cantidad: 1, precioUnitario: 100, monedaProducto: 'REAL', idItemPedido: 'item-3' },
            ],
            monedaPedido: 'REAL',
            estado: 'Pendiente',
            fecha: '2023-11-01T10:00:00.000Z',
            total: 100,
        },
         {
            id: '68e453457621ed560284518c',
            comprador: 'user-123',
            nombreComprador: 'Carlos',
            items: [
                { productoID: 'prod-002', titulo: 'Remera', cantidad: 1, precioUnitario: 100, monedaProducto: 'REAL', idItemPedido: 'item-3' },
            ],
            monedaPedido: 'REAL',
            estado: 'En Preparacion',
            fecha: '2023-11-01T10:00:00.000Z',
            total: 100,
        },
         {
            id: '68e454457621ed560284518b',
            comprador: 'user-123',
            nombreComprador: 'Carlos',
            items: [
                { productoID: 'prod-002', titulo: 'Remera', cantidad: 1, precioUnitario: 100, monedaProducto: 'REAL', idItemPedido: 'item-3' },
            ],
            monedaPedido: 'REAL',
            estado: 'Cancelado',
            fecha: '2023-11-01T10:00:00.000Z',
            total: 100,
        },
         {
            id: '68e453457621ed570284518b',
            comprador: 'user-123',
            nombreComprador: 'Carlos',
            items: [
                { productoID: 'prod-002', titulo: 'Remera', cantidad: 1, precioUnitario: 100, monedaProducto: 'REAL', idItemPedido: 'item-3' },
            ],
            monedaPedido: 'REAL',
            estado: 'Enviado',
            fecha: '2023-11-01T10:00:00.000Z',
            total: 100,
        },
    ]
};

const HistorialPedidosPage = () => {
    const [pedidos, setPedidos] = useState([]);
    const [paginaActual, setPaginaActual] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [cargando, setCargando] = useState(true);

    const pedidosPorPagina = pedidosMock.porPagina; 

    useEffect(() => {
        // Simular carga de datos paginados
        setCargando(true);
        setTimeout(() => {
            const startIndex = (paginaActual - 1) * pedidosPorPagina;
            const endIndex = startIndex + pedidosPorPagina;
            const pedidosParaPagina = pedidosMock.data.slice(startIndex, endIndex);

            setPedidos(pedidosParaPagina);
            setTotalPaginas(pedidosMock.totalPaginas); 
            setCargando(false);
        }, 500); // Delay para simular carga
    }, [paginaActual, pedidosPorPagina]);

    const handlePageChange = (nuevaPagina) => {
        if (nuevaPagina >= 1 && nuevaPagina <= totalPaginas) {
            setPaginaActual(nuevaPagina);
        }
    };

    const getEstadoClass = (estado) => {
        switch (estado) {
            case 'Entregado': return 'estado-entregado';
            case 'Pendiente': return 'estado-pendiente';
            case 'Enviado': return 'estado-enviado';
            case 'Cancelado': return 'estado-cancelado';
            case 'Confirmado': return 'estado-confirmado';
            case 'En Preparacion': return 'estado-en-preparacion';
            default: return '';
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
    
    if (cargando) {
        return (
            <div className="historial-pedidos-page">
                <h2>Historial de Pedidos</h2>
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
            <h2>Historial de Pedidos</h2>

            {cargando ? (
                <p className="loading-message">Cargando pedidos...</p>
            ) : pedidos.length === 0 ? (
                <p className="no-pedidos-message">No tienes pedidos en tu historial.</p>
            ) : (
                <div className="pedidos-list">
                    {pedidos.map((pedido, index) => (
                        <div key={pedido.id} className="pedido-card">
                            <div className="pedido-header">
                                <h3>Pedido #{(paginaActual - 1) * pedidosPorPagina + index + 1}</h3> {/* Enumera los pedidos cronológicamente */}
                                <span className={`pedido-estado ${getEstadoClass(pedido.estado)}`}>
                                    <FaCircle size={8} /> {pedido.estado}
                                </span>
                            </div>
                            <div className="pedido-info">
                                <p><FaCalendarAlt /> Fecha: <span>{formatDate(pedido.fecha)}</span></p>
                                <p><FaDollarSign /> Total: <span>{getSimboloMoneda(pedido.monedaPedido)} {pedido.total.toFixed(2)}</span></p>
                            </div>
                            <div className="pedido-items">
                                <h4>Productos:</h4>
                                <ul>
                                    {pedido.items.map(item => (
                                        <li key={item.idItemPedido}>
                                            <span>{item.cantidad}x {item.titulo}</span>
                                            <span>{getSimboloMoneda(item.monedaProducto)} {item.precioUnitario.toFixed(2)}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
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

export default HistorialPedidosPage;