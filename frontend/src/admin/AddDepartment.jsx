import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AddDepartment() {

    const [departmentName, setDepartmentName] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (departmentName.trim() === "") {
            alert("Please enter department name!");
            return;
        }

        const department = {
            departmentName: departmentName.trim()
        };

        try {
            const response = await api.post("/saveDepartment", department);

            alert("Department added successfully!");

            navigate("/admin/departments");

        } catch (error) {
            console.error("Save Department Error:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to add department!"
            );
        }
    };

    return (
        <div className="department-page">

            <h2>Add Department</h2>

            <form onSubmit={handleSubmit} className="department-form">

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
                    Save Department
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

export default AddDepartment;