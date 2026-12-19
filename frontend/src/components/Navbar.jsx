import React from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Navbar.css";

function Navbar() {

    const navigate = useNavigate();

    const handleLogout = async () => {

        try {
            const response = await api.post("/api/auth/logout");

            if (response.data.success) {
                navigate("/", { replace: true });
            }

        } catch (error) {
            alert("Logout failed. Please try again.");
            console.error(error);
        }
    };

    return (
        <nav className="navbar">

            <h2>AUTOCARE</h2>

            <div className="navbar-links">

                <Link to="/">Login</Link>

                <Link to="/admin-dashboard">Admin</Link>

                <Link to="/employee-dashboard">Employee</Link>

                <button onClick={handleLogout} className="logout-btn">
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;