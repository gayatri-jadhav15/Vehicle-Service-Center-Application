
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ServiceJobCardList() {

    const [jobCards, setJobCards] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Fetch all Service Job Cards
    const fetchJobCards = async () => {

        try {

            setLoading(true);

            const response = await api.get(
                "/getAllServiceJobCardDetails"
            );

            console.log("Service Job Card Response:", response.data);

            setJobCards(response.data);

        } catch (error) {

            console.error("Error fetching Service Job Cards:", error);

            alert("Unable to load Service Job Cards!");

        } finally {

            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobCards();
    }, []);

    // Delete Service Job Card
    const deleteJobCard = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this Service Job Card?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await api.delete(`/deleteServiceJobCard/${id}`);

            alert("Service Job Card deleted successfully!");

            fetchJobCards();

        } catch (error) {

            console.error("Delete error:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to delete Service Job Card!"
            );
        }
    };

    if (loading) {
        return <h3>Loading Service Job Cards...</h3>;
    }

    return (

        <div className="employee-management-page">

            <h2>Service Job Card Management</h2>

            {/* ADD BUTTON */}
            <button
                onClick={() =>
                    navigate("/admin/add-service-job-card")
                }
            >
                + Add Service Job Card
            </button>

            {/* REFRESH BUTTON */}
            <button onClick={fetchJobCards}>
                Refresh
            </button>

            <br /><br />

            {jobCards.length === 0 ? (

                <h3>No Service Job Cards Found</h3>

            ) : (

                <table border="1" cellPadding="10" cellSpacing="0">

                    <thead>

                        <tr>
                            <th>Service ID</th>
                            <th>Start Date</th>
                            <th>End Date</th>
                            <th>Service Type</th>
                            <th>Description</th>
                            <th>Vehicle Number</th>
                            <th>Employee Name</th>
                            <th>Action</th>
                        </tr>

                    </thead>

                    <tbody>

                        {jobCards.map((job) => (

                            <tr key={job.serviceId}>

                                <td>{job.serviceId}</td>

                                <td>{job.serviceStartDate}</td>

                                <td>{job.serviceEndDate}</td>

                                <td>{job.serviceType}</td>

                                <td>{job.serviceDescription}</td>

                                <td>{job.vehicleNumber}</td>

                                <td>{job.employeeName}</td>

                                <td>

                                    {/* EDIT BUTTON */}
                                    <button
                                        onClick={() =>
                                            navigate(
                                                `/admin/edit-service-job-card/${job.serviceId}`
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    {/* DELETE BUTTON */}
                                    <button
                                        onClick={() =>
                                            deleteJobCard(job.serviceId)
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
    );
}

export default ServiceJobCardList;
