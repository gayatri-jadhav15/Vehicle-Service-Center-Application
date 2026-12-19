
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import Navbar from "../components/Navbar";
import "../assets/Dashboard.css";

function EmployeeServiceJobCardList() {

    const navigate = useNavigate();

    const [jobCards, setJobCards] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetch employee's assigned job cards
    useEffect(() => {
        fetchMyJobCards();
    }, []);

    const fetchMyJobCards = async () => {

        try {

            const response = await api.get("/getMyServiceJobCards");

            setJobCards(response.data);

        } catch (error) {

            console.error("Error fetching service job cards:", error);

            alert("Unable to load service job cards!");

        } finally {

            setLoading(false);

        }
    };

    // Update service job card status
    const handleStatusChange = async (serviceId, newStatus) => {

        try {

            await api.put(
                `/updateMyServiceJobCardStatus/${serviceId}`,
                { status: newStatus }
            );

            setJobCards((previousCards) =>
                previousCards.map((job) =>
                    job.serviceId === serviceId
                        ? { ...job, status: newStatus }
                        : job
                )
            );

            alert("Service status updated successfully!");

        } catch (error) {

            console.error("Error updating status:", error);

            alert(
                error.response?.data ||
                "Unable to update service status!"
            );

        }
    };

    return (

        <div className="dashboard-container">

            <Navbar />

            <div className="dashboard-content">

                <h1>My Service Job Cards</h1>

                <br />

                <button
                    onClick={() => navigate("/employee-dashboard")}
                >
                    Back to Dashboard
                </button>

                <br />
                <br />

                <h3>
                    Total Job Cards: {jobCards.length}
                </h3>

                {loading ? (

                    <p>Loading service job cards...</p>

                ) : jobCards.length === 0 ? (

                    <p>No service job cards assigned to you.</p>

                ) : (

                    <div className="table-container">

                        <table className="data-table">

                            <thead>

                                <tr>
                                    <th>Service ID</th>
                                    <th>Vehicle Number</th>
                                    <th>Customer Name</th>
                                    <th>Customer Contact Number</th>
                                    <th>Service Type</th>
                                    <th>Description</th>
                                    <th>Start Date</th>
                                    <th>End Date</th>
                                    <th>Status</th>
                                </tr>

                            </thead>

                            <tbody>

                                {jobCards.map((job) => (

                                    <tr key={job.serviceId}>

                                        <td>{job.serviceId}</td>

                                        <td>
                                            {job.vehicleNumber || "N/A"}
                                        </td>

                                        <td>
                                            {job.customerName || "N/A"}
                                        </td>

                                        <td>
                                            {job.customerPhone || "N/A"}
                                        </td>

                                        <td>
                                            {job.serviceType}
                                        </td>

                                        <td>
                                            {job.serviceDescription}
                                        </td>

                                        <td>
                                            {job.serviceStartDate}
                                        </td>

                                        <td>
                                            {job.serviceEndDate}
                                        </td>

                                        <td>

                                            <select
                                                className={`status-select ${
                                                    (job.status || "Pending") === "Pending"
                                                        ? "status-pending"
                                                        : job.status === "In Progress"
                                                        ? "status-in-progress"
                                                        : "status-completed"
                                                }`}
                                                value={job.status || "Pending"}
                                                onChange={(e) =>
                                                    handleStatusChange(
                                                        job.serviceId,
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option value="Pending">
                                                    Pending
                                                </option>

                                                <option value="In Progress">
                                                    In Progress
                                                </option>

                                                <option value="Completed">
                                                    Completed
                                                </option>

                                            </select>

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

export default EmployeeServiceJobCardList;
