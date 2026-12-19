
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function CustomerList() {

    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    useEffect(() => {
        fetchCustomers();
    }, []);

    // FETCH ALL CUSTOMERS

    const fetchCustomers = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await api.get("/getAllCustomers");

            console.log("Customer API Response:", response.data);
            console.log("Response Type:", typeof response.data);

            let data = response.data;

            // Convert JSON string into JavaScript array
            if (typeof data === "string") {
                data = JSON.parse(data);
            }

            if (Array.isArray(data)) {
                setCustomers(data);
            } else {
                console.error("Invalid customer response:", data);
                setCustomers([]);
                setError("Customer data format is incorrect.");
            }

        } catch (err) {
            console.error("Error fetching customers:", err);
            setError("Unable to load customers.");
        } finally {
            setLoading(false);
        }
    };


    // DELETE CUSTOMER
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this customer?"
        );

        if (!confirmDelete) return;

        try {
            await api.delete(`/deleteCustomer/${id}`);

            alert("Customer deleted successfully!");

            fetchCustomers();

        } catch (error) {
            console.error("Error deleting customer:", error);
            alert("Unable to delete customer!");
        }
    };

    return (
        <div className="employee-management-page">

            <h1>Customer Management</h1>

            <p>Manage all customers in your Vehicle Service Center.</p>

            <button onClick={() => navigate("/admin/add-customer")}>
                Add New Customer
            </button>

            <button onClick={fetchCustomers}>
                Refresh
            </button>

            {loading && <h3>Loading customers...</h3>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {!loading && !error && (
                <div>

                    <h2>Customer List ({customers.length})</h2>

                    {customers.length === 0 ? (
                        <p>No customers found.</p>
                    ) : (

                        <table>

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Gender</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {customers.map((customer) => (

                                    <tr key={customer.customerId}>

                                        <td>{customer.customerId}</td>

                                        <td>
                                            {customer.firstName} {customer.lastName}
                                        </td>

                                        <td>{customer.phone1}</td>

                                        <td>{customer.emailId}</td>

                                        <td>{customer.gender}</td>

                                        <td>

                                            <button
                                                className="edit-btn"
                                                onClick={() =>
                                                    navigate(`/admin/edit-customer/${customer.customerId}`)
                                                }
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() =>
                                                    handleDelete(customer.customerId)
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
            )}

        </div>
    );
}

export default CustomerList;
