import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddVehicle() {

    const navigate = useNavigate();

    const [customers, setCustomers] = useState([]);

    const [vehicleType, setVehicleType] = useState("Car");

    const [vehicle, setVehicle] = useState({
        vehicleNumber: "",
        customerId: "",
        carCompanyName: "",
        carModelName: "",
        fuelType: "",
        bikeCompanyName: "",
        bikeModelName: "",
        bikeType: ""
    });

    useEffect(() => {
        fetchCustomers();
    }, []);

    const fetchCustomers = async () => {
        try {
            const response = await api.get("/getAllCustomers");
            setCustomers(response.data);
        } catch (error) {
            console.error("Error fetching customers:", error);
        }
    };


    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const vehicleData = {
                ...vehicle,
                vehicleType: vehicleType,
                customerId: Number(vehicle.customerId)
            };

            await api.post("/createVehicle", vehicleData);

            alert("Vehicle added successfully!");

            navigate("/admin/vehicles");

        } catch (error) {
            console.error("Error adding vehicle:", error);

            alert("Unable to add vehicle!");
        }
    };
    return (
        <div className="employee-management-page">

            <h1>Add New Vehicle</h1>
            <p>Register a new customer vehicle.</p>

            <form onSubmit={handleSubmit}>

                <label>Vehicle Number</label>
                <input
                    type="text"
                    value={vehicle.vehicleNumber}
                    onChange={(e) =>
                        setVehicle({ ...vehicle, vehicleNumber: e.target.value })
                    }
                    required
                />

                <label>Vehicle Type</label>
                <select
                    value={vehicleType}
                    onChange={(e) => setVehicleType(e.target.value)}
                >
                    <option value="Car">Car</option>
                    <option value="Bike">Bike</option>
                </select>

                <label>Select Customer</label>
                <select
                    value={vehicle.customerId}
                    onChange={(e) =>
                        setVehicle({ ...vehicle, customerId: e.target.value })
                    }
                    required
                >
                    <option value="">Select Customer</option>

                    {customers.map((customer) => (
                        <option
                            key={customer.customerId}
                            value={customer.customerId}
                        >
                            {customer.firstName} {customer.lastName}
                        </option>
                    ))}
                </select>

                {vehicleType === "Car" && (
                    <>
                        <h3>Car Details</h3>

                        <label>Company Name</label>
                        <input
                            type="text"
                            value={vehicle.carCompanyName}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, carCompanyName: e.target.value })
                            }
                            required
                        />

                        <label>Model Name</label>
                        <input
                            type="text"
                            value={vehicle.carModelName}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, carModelName: e.target.value })
                            }
                            required
                        />

                        <label>Fuel Type</label>
                        <select
                            value={vehicle.fuelType}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, fuelType: e.target.value })
                            }
                            required
                        >
                            <option value="">Select Fuel</option>
                            <option value="Petrol">Petrol</option>
                            <option value="Diesel">Diesel</option>
                            <option value="CNG">CNG</option>
                            <option value="Electric">Electric</option>
                        </select>
                    </>
                )}

                {vehicleType === "Bike" && (
                    <>
                        <h3>Bike Details</h3>

                        <label>Company Name</label>
                        <input
                            type="text"
                            value={vehicle.bikeCompanyName}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, bikeCompanyName: e.target.value })
                            }
                            required
                        />

                        <label>Model Name</label>
                        <input
                            type="text"
                            value={vehicle.bikeModelName}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, bikeModelName: e.target.value })
                            }
                            required
                        />

                        <label>Bike Type</label>
                        <select
                            value={vehicle.bikeType}
                            onChange={(e) =>
                                setVehicle({ ...vehicle, bikeType: e.target.value })
                            }
                            required
                        >
                            <option value="">Select Bike Type</option>
                            <option value="Sports">Sports</option>
                            <option value="Commuter">Commuter</option>
                            <option value="Cruiser">Cruiser</option>
                            <option value="Scooter">Scooter</option>
                        </select>
                    </>
                )}

                <button type="submit">Save Vehicle</button>

                <button
                    type="button"
                    onClick={() => navigate("/admin/vehicles")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default AddVehicle;