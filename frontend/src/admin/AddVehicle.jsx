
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

    // Handle Vehicle Type Change
    const handleVehicleTypeChange = (e) => {

        const selectedType = e.target.value;

        setVehicleType(selectedType);

        setVehicle((prevVehicle) => ({
            ...prevVehicle,
            carCompanyName: "",
            carModelName: "",
            fuelType: "",
            bikeCompanyName: "",
            bikeModelName: "",
            bikeType: ""
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            const vehicleData = {
                vehicleNumber: vehicle.vehicleNumber,
                customerId: Number(vehicle.customerId),
                vehicleType: vehicleType,

                ...(vehicleType === "Car" ? {
                    carCompanyName: vehicle.carCompanyName,
                    carModelName: vehicle.carModelName,
                    fuelType: vehicle.fuelType
                } : {
                    bikeCompanyName: vehicle.bikeCompanyName,
                    bikeModelName: vehicle.bikeModelName,
                    bikeType: vehicle.bikeType
                })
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
        <div className="vehicle-form-page">

            <div className="vehicle-form-header">
                <h1>Add New Vehicle</h1>
                <p>Register a new customer vehicle.</p>
            </div>

            <form className="vehicle-form-card" onSubmit={handleSubmit}>

                <h2>Vehicle Information</h2>
                <p className="vehicle-form-subtitle">
                    Enter the basic vehicle and customer details.
                </p>

                <div className="vehicle-form-grid">

                    <div className="vehicle-form-group">
                        <label>Vehicle Number</label>
                        <input
                            type="text"
                            placeholder="Enter vehicle number"
                            value={vehicle.vehicleNumber}
                            onChange={(e) =>
                                setVehicle({
                                    ...vehicle,
                                    vehicleNumber: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div className="vehicle-form-group">
                        <label>Vehicle Type</label>
                        <select
                            value={vehicleType}
                            onChange={handleVehicleTypeChange}
                        >
                            <option value="Car">Car</option>
                            <option value="Bike">Bike</option>
                        </select>
                    </div>

                    <div className="vehicle-form-group vehicle-customer-field">
                        <label>Select Customer</label>
                        <select
                            value={vehicle.customerId}
                            onChange={(e) =>
                                setVehicle({
                                    ...vehicle,
                                    customerId: e.target.value
                                })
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
                    </div>

                </div>

                <div className="vehicle-details-section">

                    {vehicleType === "Car" && (
                        <>
                            <h2>Car Details</h2>
                            <p className="vehicle-form-subtitle">
                                Enter the car specifications.
                            </p>

                            <div className="vehicle-form-grid">

                                <div className="vehicle-form-group">
                                    <label>Company Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter car company"
                                        value={vehicle.carCompanyName}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                carCompanyName: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="vehicle-form-group">
                                    <label>Model Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter car model"
                                        value={vehicle.carModelName}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                carModelName: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="vehicle-form-group">
                                    <label>Fuel Type</label>
                                    <select
                                        value={vehicle.fuelType}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                fuelType: e.target.value
                                            })
                                        }
                                        required
                                    >
                                        <option value="">Select Fuel</option>
                                        <option value="Petrol">Petrol</option>
                                        <option value="Diesel">Diesel</option>
                                        <option value="CNG">CNG</option>
                                        <option value="Electric">Electric</option>
                                    </select>
                                </div>

                            </div>
                        </>
                    )}

                    {vehicleType === "Bike" && (
                        <>
                            <h2>Bike Details</h2>
                            <p className="vehicle-form-subtitle">
                                Enter the bike specifications.
                            </p>

                            <div className="vehicle-form-grid">

                                <div className="vehicle-form-group">
                                    <label>Company Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter bike company"
                                        value={vehicle.bikeCompanyName}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                bikeCompanyName: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="vehicle-form-group">
                                    <label>Model Name</label>
                                    <input
                                        type="text"
                                        placeholder="Enter bike model"
                                        value={vehicle.bikeModelName}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                bikeModelName: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="vehicle-form-group">
                                    <label>Bike Type</label>
                                    <select
                                        value={vehicle.bikeType}
                                        onChange={(e) =>
                                            setVehicle({
                                                ...vehicle,
                                                bikeType: e.target.value
                                            })
                                        }
                                        required
                                    >
                                        <option value="">Select Bike Type</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Commuter">Commuter</option>
                                        <option value="Cruiser">Cruiser</option>
                                        <option value="Scooter">Scooter</option>
                                    </select>
                                </div>

                            </div>
                        </>
                    )}

                </div>

                <div className="vehicle-form-actions">

                    <button type="submit" className="vehicle-save-btn">
                        Save Vehicle
                    </button>

                    <button
                        type="button"
                        className="vehicle-cancel-btn"
                        onClick={() => navigate("/admin/vehicles")}
                    >
                        Cancel
                    </button>

                </div>

            </form>

        </div>
    );
}

export default AddVehicle;
