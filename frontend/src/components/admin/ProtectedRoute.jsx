import React, { useEffect, useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { api } from '../../services/api';

const ProtectedRoute = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(null);
    const location = useLocation();

    useEffect(() => {
        const checkAuth = async () => {
            // FIX: Remove isAdminLoggedIn flag — rely solely on the JWT token verified by the backend.
            // The old boolean flag could be set by anyone in DevTools and caused a false sense of security.
            const token = localStorage.getItem('adminToken');

            if (!token) {
                setIsAuthenticated(false);
                return;
            }

            try {
                await api.admin.checkAuth();
                setIsAuthenticated(true);
            } catch (error) {
                // Token invalid or expired — clear it and force re-login
                localStorage.removeItem('adminToken');
                setIsAuthenticated(false);
            }
        };

        checkAuth();
    }, [location.pathname]);

    if (isAuthenticated === null) {
        return (
            <div className="flex h-screen items-center justify-center bg-slate-50">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-500"></div>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/secure-panel/login" replace />;
    }

    return children;
};

export default ProtectedRoute;
