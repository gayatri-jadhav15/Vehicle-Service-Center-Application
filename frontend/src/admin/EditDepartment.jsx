
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditDepartment() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [departmentName, setDepartmentName] = useState("");

    // Get department by ID
    useEffect(() => {

        const getDepartment = async () => {

            try {
                const response = await api.get(
                    `/getDepartmentById/${id}`
                );

                setDepartmentName(response.data.departmentName);

            } catch (error) {
                console.error("Error fetching department:", error);
                alert("Unable to load department!");
            }
        };

        getDepartment();

    }, [id]);

    // Update department
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (departmentName.trim() === "") {
            alert("Please enter department name!");
            return;
        }

        const department = {
            departmentId: Number(id),
            departmentName: departmentName.trim()
        };

        try {

            await api.put("/updateDepartment", department);

            alert("Department updated successfully!");

            navigate("/admin/departments");

        } catch (error) {

            console.error("Error updating department:", error);
            alert("Unable to update department!");

        }
    };

    return (
        <div className="page-container">

            <h2>Edit Department</h2>

            <form onSubmit={handleSubmit}>

                <div>
                    <label>Department Name</label>

                    <input
                        type="text"
                        value={departmentName}
                        onChange={(e) =>
                            setDepartmentName(e.target.value)
                        }
                        placeholder="Enter department name"
                        required
                    />
                </div>

                <br />

                <button type="submit">
                    Update Department
                </button>

                <button
                    type="button"
                    onClick={() => navigate("/admin/departments")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EditDepartment;
