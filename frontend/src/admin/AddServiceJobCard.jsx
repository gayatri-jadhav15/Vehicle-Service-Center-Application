
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddServiceJobCard() {

    const navigate = useNavigate();

    const [vehicles, setVehicles] = useState([]);
    const [employees, setEmployees] = useState([]);

    const [jobCard, setJobCard] = useState({
        serviceStartDate: "",
        serviceEndDate: "",
        serviceType: "",
        serviceDescription: "",
        vehicleId: "",
        employeeId: ""
    });

    // Fetch Vehicles and Employees
    useEffect(() => {
        fetchVehicles();
        fetchEmployees();
    }, []);

    const fetchVehicles = async () => {
        try {
            const response = await api.get("/getAllVehicles");
            setVehicles(response.data);
        } catch (error) {
            console.error("Vehicle loading error:", error);
            alert("Unable to load vehicles!");
        }
    };

    const fetchEmployees = async () => {
        try {
            const response = await api.get("/getAllEmployees");
            setEmployees(response.data);
        } catch (error) {
            console.error("Employee loading error:", error);
            alert("Unable to load employees!");
        }
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setJobCard({
            ...jobCard,
            [name]: value
        });
    };

    // Save Service Job Card
    const handleSubmit = async (e) => {
        e.preventDefault();

        if (jobCard.serviceEndDate < jobCard.serviceStartDate) {
            alert("End date cannot be before start date!");
            return;
        }

        try {
            const requestData = {
                ...jobCard,
                vehicleId: Number(jobCard.vehicleId),
                employeeId: Number(jobCard.employeeId)
            };

            const response = await api.post(
                "/saveServiceJobCardDetails",
                requestData
            );

            alert(response.data);

            navigate("/admin/service-job-cards");

        } catch (error) {
            console.error("Save error:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to save Service Job Card!"
            );
        }
    };

    return (
        <div className="service-job-title">

            <h2>Add Service Job Card</h2>

            <form onSubmit={handleSubmit} className="service-job-form">

                {/* Start Date */}
                <div>
                    <label className="service-job-label">Service Start Date</label>

                    <input
                        type="date"
                        name="serviceStartDate"
                        value={jobCard.serviceStartDate}
                        onChange={handleChange}
                        required
                        className="service-job-input"
                    />
                </div>

                <br />

                {/* End Date */}
                <div>
                    <label className="service-job-label">Service End Date</label>

                    <input
                        type="date"
                        name="serviceEndDate"
                        value={jobCard.serviceEndDate}
                        onChange={handleChange}
                        min={jobCard.serviceStartDate}
                        required
                        className="service-job-input"
                    />
                </div>

                <br />

                {/* Service Type */}
                <div>
                    <label className="service-job-label">Service Type</label>

                    <input
                        type="text"
                        name="serviceType"
                        value={jobCard.serviceType}
                        onChange={handleChange}
                        placeholder="Enter service type"
                        required
                        className="service-job-input"
                    />
                </div>

                <br />

                {/* Description */}
                <div>
                    <label className="service-job-label">Service Description</label>

                    <textarea
                        name="serviceDescription"
                        value={jobCard.serviceDescription}
                        onChange={handleChange}
                        placeholder="Enter service description"
                        required
                        className="service-job-input service-job-textarea"
                    />
                </div>

                <br />

                {/* Vehicle Dropdown */}
                <div>
                    <label className="service-job-label">Select Vehicle</label>

                    <select
                        name="vehicleId"
                        value={jobCard.vehicleId}
                        onChange={handleChange}
                        required
                        className="service-job-input"
                    >
                        <option value="">-- Select Vehicle --</option>

                        {vehicles.map((vehicle) => (
                            <option
                                key={vehicle.vehicleId}
                                value={vehicle.vehicleId}
                            >
                                {vehicle.vehicleNumber}
                            </option>
                        ))}
                    </select>
                </div>

                <br />

                {/* Employee Dropdown */}
                <div>
                    <label className="service-job-label">Select Employee</label>

                    <select
                        name="employeeId"
                        value={jobCard.employeeId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">-- Select Employee --</option>

                        {employees.map((employee) => (
                            <option
                                key={employee.employeeId}
                                value={employee.employeeId}
                            >
                                {employee.firstName} {employee.middleName} {employee.lastName}
                            </option>
                        ))}
                    </select>
                </div>

                <br />

                <button type="submit" className="service-job-save">
                    Save Service Job Card
                </button>

                <button className="service-job-cancel"
                    type="button"
                    onClick={() => navigate("/admin/service-job-cards")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default AddServiceJobCard;
