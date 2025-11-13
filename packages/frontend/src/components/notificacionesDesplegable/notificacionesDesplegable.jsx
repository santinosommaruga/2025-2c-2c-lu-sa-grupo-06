import React, { useState, useEffect, useRef } from 'react';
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

  const filtroSelectRef = useRef(null);


  // useEffect para manejar el FOCO y la tecla 'Escape'
  useEffect(() => {
    // Solo si el panel está visible
    if (visible) {
      const timer = setTimeout(() => {
        filtroSelectRef.current?.focus(); // Mueve el foco al panel  
      }, 100); 

      // Función para manejar la tecla 'Escape'
      const handleEsc = (event) => {
      if (event.key === 'Escape') {
        onClose(); // Cierra el desplegable
      }
      };

      window.addEventListener('keydown', handleEsc);
      // Limpieza: quitamos el timer y el listener cuando se cierra
      return () => {
        clearTimeout(timer);
        window.removeEventListener('keydown', handleEsc);
      };
      }  
  }, [visible, onClose]); // Este efecto se ejecuta cada vez que 'visible' cambia


  const recargarNotificaciones = async (filtro) => {
    setIsLoading(true);
    try {
      const data = await obtenerNotificaciones(filtro);
      console.log('Notificaciones obtenidas:', data);
      const numNoLeidas = data.filter(n => !n.leida).length;
      onUpdateBadge(numNoLeidas); 

      setNotificaciones(data); 

    } catch (error) {
      console.error('Error al cargar notificaciones:', error);
      setNotificaciones([]);
      onUpdateBadge(0); 
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    recargarNotificaciones(filtroNotificaciones);
  }, [filtroNotificaciones, onUpdateBadge]); 

  const tildarComoLeida = async (idNotificacion) => {
    try {
      await marcarComoLeida(idNotificacion); 
      
      // Tras marcar, recargamos la lista con el filtro actual para reflejar el cambio.
      recargarNotificaciones(filtroNotificaciones);

    } catch (error) {
      console.error('No se pudo marcar como leída:', error);
    }
  };

  return (
    <div className={`notificaciones-desplegable ${visible ? 'open' : ''}`}>
      <div className="notificaciones-header">
        <h3 id="notif-title">Notificaciones</h3>
        <div className="filtro-container">
          <FaFilter className="filtro-icon" />
          <select 
            ref={filtroSelectRef} 
            value={filtroNotificaciones} 
            onChange={(e) => setFiltroNotificaciones(e.target.value)}
            className="filtro-select"
            aria-label='Filtro de notificaciones'
          >
            <option value="todas" aria-label='Todas'>Todas</option>
            <option value="noLeidas" aria-label='No leídas'>No Leídas</option>
            <option value="leidas" aria-label='Leídas'>Leídas</option>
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
                  aria-label='Marcar como leída'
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