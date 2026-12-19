
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "../assets/Dashboard.css";

function EmployeeCustomerList() {

    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            setLoading(true);

            const response = await api.get("/getMyCustomers");

            setCustomers(response.data);
            setError("");

        } catch (error) {
            console.error("Error fetching customers:", error);

            setError(
                error.response?.data ||
                "Unable to load customer details."
            );

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="dashboard-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>My Customer Details</h1>

                <p>View customers connected to your assigned service job cards.</p>

                <br />

                <button onClick={() => navigate("/employee-dashboard")}>
                    Back to Dashboard
                </button>

                <button
                    className="refresh-btn"
                    onClick={fetchCustomers}
                    style={{ marginLeft: "10px" }}
                >
                    ↻ Refresh
                </button>

                <br />
                <br />

                <h3>Total Customers: {customers.length}</h3>

                {loading ? (
                    <p>Loading customers...</p>

                ) : error ? (
                    <p style={{ color: "red" }}>{error}</p>

                ) : customers.length === 0 ? (
                    <p>No customers assigned to you.</p>

                ) : (

                    <div className="table-container">

                        <table className="data-table">

                            <thead>
                                <tr>
                                    <th>Customer ID</th>
                                    <th>First Name</th>
                                    <th>Middle Name</th>
                                    <th>Last Name</th>
                                    <th>Phone 1</th>
                                    <th>Phone 2</th>
                                    <th>Email</th>
                                    <th>Gender</th>
                                </tr>
                            </thead>

                            <tbody>

                                {customers.map((customer) => (
                                    <tr key={customer.customerId}>

                                        <td>{customer.customerId}</td>
                                        <td>{customer.firstName || "N/A"}</td>
                                        <td>{customer.middleName || "N/A"}</td>
                                        <td>{customer.lastName || "N/A"}</td>
                                        <td>{customer.phone1 || "N/A"}</td>
                                        <td>{customer.phone2 || "N/A"}</td>
                                        <td>{customer.emailId || "N/A"}</td>
                                        <td>{customer.gender || "N/A"}</td>

                                    </tr>
                                ))}

                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default EmployeeCustomerList;
