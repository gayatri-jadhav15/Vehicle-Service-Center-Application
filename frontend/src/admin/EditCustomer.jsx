
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function EditCustomer() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [customer, setCustomer] = useState({
        firstName: "",
        middleName: "",
        lastName: "",
        phone1: "",
        phone2: "",
        emailId: "",
        dateOfBirth: "",
        gender: ""
    });

    useEffect(() => {
        fetchCustomer();
    }, []);

    const fetchCustomer = async () => {
        try {
            const response = await api.get(`/getCustomerById/${id}`);

            const data = response.data;

            setCustomer({
                firstName: data.firstName || "",
                middleName: data.middleName || "",
                lastName: data.lastName || "",
                phone1: data.phone1 || "",
                phone2: data.phone2 || "",
                emailId: data.emailId || "",
                dateOfBirth: data.dateOfBirth || "",
                gender: data.gender || ""
            });

        } catch (error) {
            console.error("Error fetching customer:", error);
            alert("Unable to load customer details!");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setCustomer({
            ...customer,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await api.put("/updateCustomer", {
                customerId: Number(id),
                ...customer
            });

            alert("Customer updated successfully!");

            navigate("/admin/customers");

        } catch (error) {
            console.error("Error updating customer:", error);
            alert("Unable to update customer!");
        }
    };

    return (
        <div className="dashboard-container">
            <div className="dashboard-content">

                <h1>Edit Customer</h1>
                <p>Update customer information below.</p>

                <form onSubmit={handleSubmit}>

                    <label>First Name</label>
                    <input
                        type="text"
                        name="firstName"
                        value={customer.firstName}
                        onChange={handleChange}
                        required
                    />

                    <label>Middle Name</label>
                    <input
                        type="text"
                        name="middleName"
                        value={customer.middleName}
                        onChange={handleChange}
                    />

                    <label>Last Name</label>
                    <input
                        type="text"
                        name="lastName"
                        value={customer.lastName}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number 1</label>
                    <input
                        type="tel"
                        name="phone1"
                        value={customer.phone1}
                        onChange={handleChange}
                        required
                    />

                    <label>Phone Number 2</label>
                    <input
                        type="tel"
                        name="phone2"
                        value={customer.phone2}
                        onChange={handleChange}
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="emailId"
                        value={customer.emailId}
                        onChange={handleChange}
                        required
                    />

                    <label>Date of Birth</label>
                    <input
                        type="date"
                        name="dateOfBirth"
                        value={customer.dateOfBirth}
                        onChange={handleChange}
                        required
                    />

                    <label>Gender</label>
                    <select
                        name="gender"
                        value={customer.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                    </select>

                    <br /><br />

                    <button type="submit">
                        Update Customer
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/customers")}
                    >
                        Cancel
                    </button>

                </form>

            </div>
        </div>
    );
}

export default EditCustomer;
