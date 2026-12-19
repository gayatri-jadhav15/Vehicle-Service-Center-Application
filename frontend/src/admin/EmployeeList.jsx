
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function EmployeeList() {

    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this employee?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/deleteEmployee/${id}`);

            alert("Employee deleted successfully!");

            fetchEmployees();

        } catch (error) {
            console.error("Error deleting employee:", error);

            alert(
                error.response?.data?.message ||
                "Unable to delete employee!"
            );
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            setLoading(true);

            const response = await api.get("/getAllEmployees");

            setEmployees(response.data);
            setError("");

        } catch (err) {
            console.error(err);
            setError("Unable to load employees.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="employee-management-page">

            <h1>Employee Management</h1>
            <p>Manage all employees in your Vehicle Service Center.</p>

            <button onClick={() => navigate("/admin-dashboard")}>
                Back to Dashboard
            </button>

            <button onClick={() => navigate("/admin/add-employee")}>
                Add Employee
            </button>
            <button onClick={fetchEmployees}>
                Refresh
            </button>

            {loading && <h3>Loading employees...</h3>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
                <div>
                    <h2>Employee List ({employees.length})</h2>

                    {employees.length === 0 ? (
                        <p>No employees found.</p>
                    ) : (
                        <table>
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Gender</th>
                                    <th>Department</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>
                                {employees.map((emp) => (
                                    <tr key={emp.employeeId}>
                                        <td>{emp.employeeId}</td>
                                        <td>
                                            {emp.firstName} {emp.lastName}
                                        </td>
                                        <td>{emp.phone1}</td>
                                        <td>{emp.emailId}</td>
                                        <td>{emp.gender}</td>
                                        <td>
                                            {emp.department?.departmentName || "N/A"}
                                        </td>
                                        <td>
                                            <button
                                                className="edit-btn"
                                                onClick={() => navigate(`/admin/edit-employee/${emp.employeeId}`)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => handleDelete(emp.employeeId)}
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

export default EmployeeList;
