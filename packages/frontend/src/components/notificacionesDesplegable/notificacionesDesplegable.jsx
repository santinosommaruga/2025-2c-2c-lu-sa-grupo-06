import React, { useState, useEffect } from 'react';
import './notificacionesDesplegable.css'; 
import { FaCheckCircle, FaFilter } from 'react-icons/fa';
import { obtenerNotificaciones, marcarComoLeida } from '../../services/notificacionesService';

const NotificacionesDesplegable = ({
  visible,
  onClose,
  onUpdateBadge // Callback de App.jsx para actualizar el badge
}) => {
  const [notificaciones, setNotificaciones] = useState([]);
  const [filtroNotificaciones, setFiltroNotificaciones] = useState('todas');
  const [isLoading, setIsLoading] = useState(false);


  // --- FUNCIÓN DE CARGA DE DATOS ---
  const recargarNotificaciones = async (filtro) => {
    setIsLoading(true);
    try {
      const data = await obtenerNotificaciones(filtro);
      
      // 1. SIEMPRE comunicamos el recuento TOTAL de NO LEÍDAS para el badge
      const numNoLeidas = data.filter(n => !n.leida).length;
      onUpdateBadge(numNoLeidas); 

      // 2. Solo actualizamos la lista interna con el resultado filtrado de la API
      setNotificaciones(data); 

    } catch (error) {
      console.error('Error al cargar notificaciones:', error);
      setNotificaciones([]);
      onUpdateBadge(0); 
    } finally {
      setIsLoading(false);
    }
  };

  // --- EFECTO DE CARGA (Para carga inicial y al cambiar filtro) ---
  useEffect(() => {
    // Esto se ejecuta al montar el componente (para cargar el badge inicial)
    // y cada vez que el filtro interno cambia
    recargarNotificaciones(filtroNotificaciones);
  }, [filtroNotificaciones, onUpdateBadge]); 


  // --- FUNCIÓN PARA MARCAR COMO LEÍDA ---
  const tildarComoLeida = async (idNotificacion) => {
    try {
      await marcarComoLeida(idNotificacion); 
      
      // Tras marcar, recargamos la lista con el filtro actual para reflejar el cambio.
      recargarNotificaciones(filtroNotificaciones);

    } catch (error) {
      console.error('No se pudo marcar como leída:', error);
    }
  };

  
  // --- RENDERING ---
  return (
    <div className={`notificaciones-desplegable ${visible ? 'open' : ''}`}>
      <div className="notificaciones-header">
        <h3>Notificaciones</h3>
        <div className="filtro-container">
          <FaFilter className="filtro-icon" />
          <select 
            value={filtroNotificaciones} 
            onChange={(e) => setFiltroNotificaciones(e.target.value)}
            className="filtro-select"
          >
            <option value="todas">Todas</option>
            <option value="noLeidas">No Leídas</option>
            <option value="leidas">Leídas</option>
          </select>
        </div>
        <button className="close-btn" onClick={onClose}>&times;</button>
      </div>
      <div className="notificaciones-list">
        {isLoading && <p className="loading">Cargando notificaciones...</p>}
        {!isLoading && notificaciones.length === 0 ? (
          <p className="no-notificaciones">No hay notificaciones para mostrar.</p>
        ) : (
          !isLoading && notificaciones.map(notif => (
            <div 
              key={notif.id} 
              className={`notificacion-item ${notif.leida ? 'leida' : 'no-leida'}`}
            >
              <div className="notificacion-content">
                <p className="notificacion-mensaje">{notif.mensaje}</p>
                <span className="notificacion-fecha">
                  {new Date(notif.fechaAlta).toLocaleString()}
                </span>
                {notif.leida && notif.fechaLeida && (
                  <span className="notificacion-fecha-leida">
                    (Leída: {new Date(notif.fechaLeida).toLocaleString()})
                  </span>
                )}
              </div>
              
              {!notif.leida && (
                <button 
                  className="marcar-leida-btn" 
                  onClick={() => tildarComoLeida(notif.id)}
                  title="Marcar como leída"
                >
                  <FaCheckCircle />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default NotificacionesDesplegable;