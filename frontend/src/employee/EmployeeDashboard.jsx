
import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../assets/Dashboard.css";

function EmployeeDashboard() {

    const navigate = useNavigate();

    return (
        <div className="dashboard-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>Employee Dashboard</h1>
                <h2>Welcome Employee!</h2>

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>My Profile</h3>
                        <br />
                        <button
                            onClick={() =>
                                navigate("/employee/my-profile")
                            }
                        >
                            View Profile
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h3>Service Job Cards</h3>
                        <br />
                        <button
                            onClick={() =>
                                navigate("/employee/service-job-cards")
                            }
                        >
                            View Job Cards
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h3>Vehicle Details</h3>
                        <br />
                        <button
                            onClick={() =>
                                navigate("/employee/vehicles")
                            }
                        >
                            View Vehicles
                        </button>
                    </div>

                    <div className="dashboard-card">
                        <h3>Customer Details</h3>
                        <br />
                        <button
                            onClick={() =>
                                navigate("/employee/customers")
                            }
                        >
                            View Customers
                        </button>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default EmployeeDashboard;
