import React, { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../services/api";

function ProtectedRoute({ children, allowedRole }) {

    const [authenticated, setAuthenticated] = useState(null);
    const [role, setRole] = useState("");

    useEffect(() => {

        const checkLogin = async () => {

            try {
                const response = await api.get("/api/auth/check");

                if (response.data.authenticated) {
                    setAuthenticated(true);
                    setRole(response.data.role);
                } else {
                    setAuthenticated(false);
                }

            } catch (error) {
                setAuthenticated(false);
            }
        };

        checkLogin();

    }, []);

    if (authenticated === null) {
        return <h2>Checking login...</h2>;
    }

    if (!authenticated) {
        return <Navigate to="/" replace />;
    }

    if (role.toLowerCase() !== allowedRole.toLowerCase()) {
        return <Navigate to="/" replace />;
    }

    return children;
}

export default ProtectedRoute;