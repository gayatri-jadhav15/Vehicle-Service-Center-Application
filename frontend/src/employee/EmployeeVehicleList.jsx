
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "../assets/Dashboard.css";

function EmployeeVehicleList() {

    const navigate = useNavigate();

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchVehicles();
    }, []);

    // Fetch vehicles assigned to logged-in employee
    const fetchVehicles = async () => {

        try {

            setLoading(true);

            const response = await api.get("/getMyVehicles");

            setVehicles(response.data);
            setError("");

        } catch (error) {

            console.error("Error fetching vehicles:", error);

            setError(
                error.response?.data ||
                "Unable to load vehicle details."
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div className="dashboard-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>My Vehicle Details</h1>

                <p>View vehicles assigned to your service job cards.</p>

                <br />

                <button
                    onClick={() => navigate("/employee-dashboard")}
                >
                    Back to Dashboard
                </button>

                <button
                    className="refresh-btn"
                    onClick={fetchVehicles}
                    style={{ marginLeft: "10px" }}
                >
                    ↻ Refresh
                </button>

                <br />
                <br />

                <h3>Total Vehicles: {vehicles.length}</h3>

                {loading ? (

                    <h3>Loading vehicles...</h3>

                ) : error ? (

                    <p style={{ color: "red" }}>{error}</p>

                ) : vehicles.length === 0 ? (

                    <p>No vehicles assigned to you.</p>

                ) : (

                    <div className="table-container">

                        <table className="data-table">

                            <thead>

                                <tr>
                                    <th>Vehicle ID</th>
                                    <th>Vehicle Number</th>
                                    <th>Vehicle Type</th>
                                    <th>Company</th>
                                    <th>Model</th>
                                    <th>Vehicle Type</th>
                                    <th>Customer ID</th>
                                </tr>

                            </thead>

                            <tbody>

                                {vehicles.map((vehicle) => (

                                    <tr key={vehicle.vehicleId}>

                                        <td>{vehicle.vehicleId}</td>

                                        <td>{vehicle.vehicleNumber}</td>

                                        <td>{vehicle.vehicleType}</td>

                                        <td>
                                            {vehicle.vehicleType === "Car"
                                                ? vehicle.carCompanyName
                                                : vehicle.bikeCompanyName}
                                        </td>

                                        <td>
                                            {vehicle.vehicleType === "Car"
                                                ? vehicle.carModelName
                                                : vehicle.bikeModelName}
                                        </td>

                                        <td>
                                            {vehicle.vehicleType === "Car"
                                                ? vehicle.fuelType
                                                : vehicle.bikeType}
                                        </td>

                                        <td>
                                            {vehicle.customerId ?? "N/A"}
                                        </td>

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

export default EmployeeVehicleList;
