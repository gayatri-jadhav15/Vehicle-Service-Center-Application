import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function AddEmployee() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        phone1: "",
        phone2: "",
        emailId: "",
        dateOfBirth: "",
        gender: "",
        profileImage: "",
        departmentId: "",
        username: "",
        password: ""
    });

    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        fetchDepartments();
    }, []);

    const fetchDepartments = async () => {
        try {
            const response = await api.get("/getAllDepartments");
            setDepartments(response.data);
        } catch (error) {
            console.error("Error fetching departments:", error);
            alert("Unable to load departments!");
        }
    };
    const handleChange = (e) => {
        const { name, value } = e.target;

        setEmployee({
            ...employee,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/createEmployee", {
                ...employee,
                departmentId: Number(employee.departmentId)
            });

            alert("Employee added successfully!");

            navigate("/admin/employees");

        } catch (error) {
            console.error("Error adding employee:", error);

            alert(
                error.response?.data?.message ||
                "Unable to add employee. Please try again."
            );
        }
    };
    return (
        <div className="dashboard-container">

            <div className="dashboard-content">

                <h1>Add New Employee</h1>
                <p>Enter employee personal details.</p>

                <form onSubmit={handleSubmit}>

                    <label>First Name</label>
                    <input
                        type="text"
                        name="firstName"
                        value={employee.firstName}
                        onChange={handleChange}
                        required
                    />

                    <label>Middle Name</label>
                    <input
                        type="text"
                        name="middleName"
                        value={employee.middleName}
                        onChange={handleChange}
                    />

                    <label>Last Name</label>
                    <input
                        type="text"
                        name="lastName"
                        value={employee.lastName}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number 1</label>
                    <input
                        type="tel"
                        name="phone1"
                        value={employee.phone1}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number 2</label>
                    <input
                        type="tel"
                        name="phone2"
                        value={employee.phone2}
                        onChange={handleChange}
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="emailId"
                        value={employee.emailId}
                        onChange={handleChange}
                        required
                    />

                    <label>Date of Birth</label>
                    <input
                        type="date"
                        name="dateOfBirth"
                        value={employee.dateOfBirth}
                        onChange={handleChange}
                        required
                    />

                    <label>Gender</label>
                    <select
                        name="gender"
                        value={employee.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>
                    <label>Department</label>

                    <select
                        name="departmentId"
                        value={employee.departmentId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Department</option>

                        {departments.map((dept) => (
                            <option
                                key={dept.departmentId}
                                value={dept.departmentId}
                            >
                                {dept.departmentName}
                            </option>
                        ))}
                    </select>

                    {/* Login Details */}

                    <h2>Login Details</h2>

                    <label>Username</label>
                    <input
                        type="text"
                        name="username"
                        value={employee.username}
                        onChange={handleChange}
                        placeholder="Enter username"
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        name="password"
                        value={employee.password}
                        onChange={handleChange}
                        placeholder="Enter password"
                        required
                    />
                    <button type="submit">
                        Save Employee
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/employees")}
                    >
                        Cancel
                    </button>
                </form>

            </div>
        </div>
    );
}

export default AddEmployee;
