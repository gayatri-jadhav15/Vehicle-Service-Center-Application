import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function EditEmployee() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [employee, setEmployee] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        phone1: "",
        phone2: "",
        emailId: "",
        dateOfBirth: "",
        gender: ""
    });
    
    const [departments, setDepartments] = useState([]);
    useEffect(() => {
        fetchEmployee();
        fetchDepartments();
    }, []);

    const fetchEmployee = async () => {
        try {
            const response = await api.get(`/getEmployeeById/${id}`);

            setEmployee({
                firstName: response.data.firstName || "",
                middleName: response.data.middleName || "",
                lastName: response.data.lastName || "",
                phone1: response.data.phone1 || "",
                phone2: response.data.phone2 || "",
                emailId: response.data.emailId || "",
                dateOfBirth: response.data.dateOfBirth || "",
                gender: response.data.gender || "",
                departmentId: response.data.department?.departmentId || ""
            });

        } catch (error) {
            console.error(error);
            alert("Unable to load employee details!");
        }
    };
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
            await api.put("/updateEmployee", {
                employeeId: Number(id),
                firstName: employee.firstName,
                middleName: employee.middleName,
                lastName: employee.lastName,
                phone1: employee.phone1,
                phone2: employee.phone2,
                emailId: employee.emailId,
                dateOfBirth: employee.dateOfBirth,
                gender: employee.gender,
                department: {
                    departmentId: Number(employee.departmentId)
                }
            });

            alert("Employee updated successfully!");
            navigate("/admin/employees");

        } catch (error) {
            console.error(error);
            alert("Unable to update employee!");
        }
    };

    return (
        <div className="edit-employee-page">
            <div className="dashboard-content">

                <h1>Edit Employee</h1>

                <form onSubmit={handleSubmit}>

                    <label>First Name</label>
                    <input name="firstName" value={employee.firstName}
                        onChange={handleChange} required />

                    <label>Middle Name</label>
                    <input name="middleName" value={employee.middleName}
                        onChange={handleChange} />

                    <label>Last Name</label>
                    <input name="lastName" value={employee.lastName}
                        onChange={handleChange} required />

                    <label>Phone Number 1</label>
                    <input name="phone1" value={employee.phone1}
                        onChange={handleChange} required />

                    <label>Phone Number 2</label>
                    <input name="phone2" value={employee.phone2}
                        onChange={handleChange} />

                    <label>Email</label>
                    <input type="email" name="emailId"
                        value={employee.emailId}
                        onChange={handleChange} required />

                    <label>Date of Birth</label>
                    <input type="date" name="dateOfBirth"
                        value={employee.dateOfBirth}
                        onChange={handleChange} required />

                    <label>Gender</label>
                    <select name="gender" value={employee.gender}
                        onChange={handleChange} required>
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

                    <br /><br />

                    <button type="submit">Update Employee</button>

                    <button type="button"
                        onClick={() => navigate("/admin/employees")}>
                        Cancel
                    </button>

                </form>
            </div>
        </div>
    );
}

export default EditEmployee;