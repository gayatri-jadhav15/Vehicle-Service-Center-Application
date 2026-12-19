
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function DepartmentList() {

    const [departments, setDepartments] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    // Get all departments
    const getDepartments = async () => {
        try {
            const response = await api.get("/getAllDepartments");
            setDepartments(response.data);
        } catch (error) {
            console.error("Error fetching departments:", error);
            alert("Unable to load departments!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getDepartments();
    }, []);

    // Delete department
    const deleteDepartment = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this department?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/deleteDepartment/${id}`);

            alert("Department deleted successfully!");

            getDepartments();

        } catch (error) {
            console.error("Error deleting department:", error);
            alert("Unable to delete department!");
        }
    };

    return (
        <div className="department-page">

            <h2>Department Management</h2>

            <button onClick={() => navigate("/admin/add-department")} className="btn-add">
                + Add Department
            </button>

            <button onClick={getDepartments} className="btn-refresh">
                Refresh
            </button>

            {loading ? (
                <p>Loading departments...</p>
            ) : departments.length === 0 ? (
                <p>No departments found.</p>
            ) : (

                <table border="1" cellPadding="12" cellSpacing="0"
                    style={{ width: "100%", marginTop: "20px" }} className="department-table">

                    <thead>
                        <tr>
                            <th>Department ID</th>
                            <th>Department Name</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {departments.map((department) => (

                            <tr key={department.departmentId}>

                                <td>{department.departmentId}</td>

                                <td>{department.departmentName}</td>

                                <td>
                                    <button className="btn-edit"
                                        onClick={() =>
                                            navigate(
                                                `/admin/edit-department/${department.departmentId}`
                                            )
                                        }
                                    >
                                        Edit
                                    </button>

                                    <button className="btn-delete"
                                        onClick={() =>
                                            deleteDepartment(department.departmentId)
                                        }
                                        style={{ marginLeft: "10px" }}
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

export default DepartmentList;
