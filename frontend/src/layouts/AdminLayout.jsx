
import React from "react";
import { Outlet } from "react-router-dom";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AdminLayout.css";

function AdminLayout() {

    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post("/api/auth/logout");
            navigate("/");
        } catch (error) {
            console.error("Logout failed:", error);
            alert("Unable to logout!");
        }
    };

    return (
        <div className="admin-layout">

            {/* TOP NAVBAR */}
            <header className="admin-topbar">
                <h2 className="admin-logo">
                    AUTO<span>CARE</span>
                </h2>

                <div className="topbar-right">
                    <span>Administration Panel</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            </header>

            {/* SIDEBAR */}
            <aside className="admin-sidebar">

                <h4>MAIN MENU</h4>

                <nav>
                    <NavLink to="/admin-dashboard">
                        <span>▣</span> Dashboard
                    </NavLink>

                    <NavLink to="/admin/employees">
                        <span>👨‍🔧</span> Employee Management
                    </NavLink>

                    <NavLink to="/admin/customers">
                        <span>👥</span> Customer Management
                    </NavLink>

                    <NavLink to="/admin/vehicles">
                        <span>🚘</span> Vehicle Management
                    </NavLink>

                    <NavLink to="/admin/service-job-cards">
                        <span>🔧</span> Service Job Cards
                    </NavLink>

                    <NavLink to="/admin/departments">
                        <span>🏢</span> Department Management
                    </NavLink>

                    <NavLink to="/admin/salaries">
                        <span>💰</span> Salary Management
                    </NavLink>

                   

                    <div className="sidebar-disabled">
                        <span>⚙</span> Admin Management
                    </div>
                </nav>

            </aside>

            {/* MAIN CONTENT */}
            <main className="admin-main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default AdminLayout;
