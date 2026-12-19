
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function VehicleList() {

    const [vehicles, setVehicles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const response = await api.get("/getAllVehicles");
            setVehicles(response.data);
            setError("");
        } catch (error) {
            console.error("Error fetching vehicles:", error);
            setError("Unable to load vehicles.");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this vehicle?"
        );

        if (confirmDelete) {
            try {
                await api.delete(`/deleteVehicle/${id}`);
                alert("Vehicle deleted successfully!");
                fetchVehicles();
            } catch (error) {
                console.error("Error deleting vehicle:", error);

                const errorMessage =
                    error.response?.data?.message ||
                    error.response?.data ||
                    "Unable to delete vehicle!";

                alert(errorMessage);
            }
        }
    };

    return (
        <div className="employee-management-page">

            <h1>Vehicle Management</h1>

            <p>Manage all vehicles in your Vehicle Service Center.</p>

            <div style={{ marginBottom: "20px" }}>

                <button onClick={() => navigate("/admin/add-vehicle")}>
                    + Add New Vehicle
                </button>

                <button
                    className="refresh-btn"
                    onClick={fetchVehicles}
                >
                    ↻ Refresh
                </button>

            </div>

            {loading && <h3>Loading vehicles...</h3>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
                <div>

                    <h2>Vehicle List ({vehicles.length})</h2>

                    {vehicles.length === 0 ? (
                        <p>No vehicles found.</p>
                    ) : (

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Vehicle Number</th>
                                    <th>Type</th>
                                    <th>Company</th>
                                    <th>Model</th>
                                    <th>Fuel / Bike Type</th>
                                    <th>Customer ID</th>
                                    <th>Action</th>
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

                                        <td>{vehicle.customerId ?? "N/A"}</td>

                                        <td>
                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(vehicle.vehicleId)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    )}

                </div>
            )}

        </div>
    );
}

export default VehicleList;
