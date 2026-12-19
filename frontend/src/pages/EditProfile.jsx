
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function EditProfile() {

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

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        getMyProfile();
    }, []);

    const getMyProfile = async () => {
        try {
            const response = await api.get("/api/auth/my-profile");

            if (response.data.success) {
                const data = response.data.employee;

                setEmployee({
                    firstName: data.firstName || "",
                    middleName: data.middleName || "",
                    lastName: data.lastName || "",
                    phone1: data.phone1 || "",
                    phone2: data.phone2 || "",
                    emailId: data.emailId || "",
                    dateOfBirth: data.dateOfBirth || "",
                    gender: data.gender || ""
                });
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.error("Error loading profile:", error);
            alert("Unable to load profile!");
        } finally {
            setLoading(false);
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
            setSaving(true);

            const response = await api.put(
                "/api/auth/update-my-profile",
                employee
            );

            if (response.data.success) {
                alert("Profile updated successfully!");
                navigate("/employee/my-profile");
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.error("Update error:", error);
            alert(error.response?.data?.message || "Unable to update profile!");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <h3>Loading profile...</h3>;
    }

    return (
        <div className="dashboard-content">

            <h1>Edit My Profile</h1>

            <div className="dashboard-card edit-profile-card">

                <form onSubmit={handleSubmit}>

                    <div className="edit-profile-grid">

                        <div>
                            <label>First Name</label>
                            <input
                                type="text"
                                name="firstName"
                                value={employee.firstName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Middle Name</label>
                            <input
                                type="text"
                                name="middleName"
                                value={employee.middleName}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Last Name</label>
                            <input
                                type="text"
                                name="lastName"
                                value={employee.lastName}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div>
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phone1"
                                value={employee.phone1}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Alternate Phone</label>
                            <input
                                type="tel"
                                name="phone2"
                                value={employee.phone2}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="emailId"
                                value={employee.emailId}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="dateOfBirth"
                                value={employee.dateOfBirth}
                                onChange={handleChange}
                            />
                        </div>

                        <div>
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={employee.gender}
                                onChange={handleChange}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                    </div>

                    <div className="edit-profile-actions">

                        <button type="submit" disabled={saving}>
                            {saving ? "Saving..." : "Save Changes"}
                        </button>

                        <button
                            type="button"
                            onClick={() => navigate("/employee/my-profile")}
                        >
                            Cancel
                        </button>

                    </div>

                </form>

            </div>

        </div>
    );
}

export default EditProfile;
