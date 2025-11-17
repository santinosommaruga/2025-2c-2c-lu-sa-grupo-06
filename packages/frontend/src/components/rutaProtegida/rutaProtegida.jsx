import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const RutaProtegida = ({ user, rolesPermitidos, children }) => {
    
    if (!user) {
        // Si no hay usuario, mándalo al login
        return <Navigate to="/login" replace />;
    }

    if (rolesPermitidos && !rolesPermitidos.includes(user.tipo)) {
        // Si está logueado pero no tiene los roles permitidos, mándalo al home
        return <Navigate to="/" replace />;
    }

    // Si pasa las pruebas, muestra el contenido (la pantalla)
    return children ? children : <Outlet />;
};

export default RutaProtegida;