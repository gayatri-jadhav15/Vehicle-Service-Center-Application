
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditServiceJobCard() {

    const navigate = useNavigate();
    const { id } = useParams();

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

    // Fetch existing job card and dropdown data
    useEffect(() => {
        fetchJobCard();
        fetchVehicles();
        fetchEmployees();
    }, [id]);

    // Get existing Service Job Card
    const fetchJobCard = async () => {

        try {

            const response = await api.get(
                `/getServiceJobCardById/${id}`
            );

            const data = response.data;

            setJobCard({
                serviceStartDate: data.serviceStartDate || "",
                serviceEndDate: data.serviceEndDate || "",
                serviceType: data.serviceType || "",
                serviceDescription: data.serviceDescription || "",
                vehicleId: data.vehicle?.vehicleId || "",
                employeeId: data.employee?.employeeId || ""
            });

        } catch (error) {

            console.error("Job Card loading error:", error);

            alert("Unable to load Service Job Card!");
        }
    };

    // Fetch Vehicles
    const fetchVehicles = async () => {

        try {

            const response = await api.get("/getAllVehicles");

            setVehicles(response.data);

        } catch (error) {

            console.error("Vehicle loading error:", error);

            alert("Unable to load Vehicles!");
        }
    };

    // Fetch Employees
    const fetchEmployees = async () => {

        try {

            const response = await api.get("/getAllEmployees");

            setEmployees(response.data);

        } catch (error) {

            console.error("Employee loading error:", error);

            alert("Unable to load Employees!");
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

    // Update Service Job Card
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (jobCard.serviceEndDate < jobCard.serviceStartDate) {
            alert("End date cannot be before start date!");
            return;
        }

        try {

            const requestData = {
                serviceId: Number(id),
                serviceStartDate: jobCard.serviceStartDate,
                serviceEndDate: jobCard.serviceEndDate,
                serviceType: jobCard.serviceType,
                serviceDescription: jobCard.serviceDescription,

                vehicle: {
                    vehicleId: Number(jobCard.vehicleId)
                },

                employee: {
                    employeeId: Number(jobCard.employeeId)
                }
            };

            const response = await api.put(
                "/updateServiceJobCard",
                requestData
            );

            alert("Service Job Card updated successfully!");

            navigate("/admin/service-job-cards");

        } catch (error) {

            console.error("Update error:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to update Service Job Card!"
            );
        }
    };

    return (

        <div className="employee-management-page">

            <h2>Edit Service Job Card</h2>

            <form onSubmit={handleSubmit}>

                {/* Start Date */}
                <div>
                    <label>Service Start Date</label>

                    <input
                        type="date"
                        name="serviceStartDate"
                        value={jobCard.serviceStartDate}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* End Date */}
                <div>
                    <label>Service End Date</label>

                    <input
                        type="date"
                        name="serviceEndDate"
                        value={jobCard.serviceEndDate}
                        onChange={handleChange}
                        min={jobCard.serviceStartDate}
                        required
                    />
                </div>

                <br />

                {/* Service Type */}
                <div>
                    <label>Service Type</label>

                    <input
                        type="text"
                        name="serviceType"
                        value={jobCard.serviceType}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* Description */}
                <div>
                    <label>Service Description</label>

                    <textarea
                        name="serviceDescription"
                        value={jobCard.serviceDescription}
                        onChange={handleChange}
                        required
                    />
                </div>

                <br />

                {/* Vehicle */}
                <div>
                    <label>Select Vehicle</label>

                    <select
                        name="vehicleId"
                        value={jobCard.vehicleId}
                        onChange={handleChange}
                        required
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

                {/* Employee */}
                <div>
                    <label>Select Employee</label>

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

                <button type="submit">
                    Update Service Job Card
                </button>

                <button
                    type="button"
                    onClick={() =>
                        navigate("/admin/service-job-cards")
                    }
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EditServiceJobCard;
