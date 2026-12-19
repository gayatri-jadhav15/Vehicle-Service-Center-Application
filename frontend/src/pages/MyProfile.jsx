
import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function MyProfile() {

    const navigate = useNavigate();

    const [employee, setEmployee] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imageError, setImageError] = useState(false);

    const fileInputRef = useRef(null);

    useEffect(() => {
        getMyProfile();
    }, []);

    // Get Employee Profile
    const getMyProfile = async () => {
        try {
            const response = await api.get("/api/auth/my-profile");

            if (response.data.success) {
                setEmployee(response.data.employee);
            } else {
                alert(response.data.message);
            }

        } catch (error) {
            console.error(error);
            alert("Unable to load profile!");
        } finally {
            setLoading(false);
        }
    };

    // Upload Profile Photo
    const handlePhotoChange = async (event) => {

        const file = event.target.files[0];

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp"
        ];

        if (!allowedTypes.includes(file.type)) {
            alert("Please select JPG, PNG, or WEBP image.");
            event.target.value = "";
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        try {

            const response = await api.post(
                "/api/auth/upload-my-profile-image",
                formData
            );

            if (response.data.success) {

                setEmployee((prev) => ({
                    ...prev,
                    profileImage: response.data.profileImage
                }));

                setImageError(false);

                alert("Profile photo updated successfully!");

            } else {
                alert(response.data.message);
            }

        } catch (error) {

            console.error("Photo upload error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to upload profile photo!"
            );

        } finally {
            event.target.value = "";
        }
    };

    if (loading) {
        return <h3>Loading Profile...</h3>;
    }

    if (!employee) {
        return <h3>Profile not found!</h3>;
    }

    const fullName = [
        employee.firstName,
        employee.middleName,
        employee.lastName
    ].filter(Boolean).join(" ");

    const profileImage = employee.profileImage
        ? `http://localhost:8080/${employee.profileImage}`
        : "";

    return (
        <div className="instagram-profile">

            <div className="instagram-profile-header">

                {/* Profile Photo Section */}
                <div className="profile-photo-section">

                    <div className="instagram-profile-photo">

                        {profileImage && !imageError ? (

                            <img
                                src={profileImage}
                                alt="Employee Profile"
                                onError={() => setImageError(true)}
                            />

                        ) : (

                            <div className="profile-initial">
                                {employee.firstName?.charAt(0).toUpperCase()}
                            </div>

                        )}

                    </div>

                    {/* Hidden File Input */}
                    <input
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        ref={fileInputRef}
                        style={{ display: "none" }}
                        onChange={handlePhotoChange}
                    />

                    {/* Change Profile Photo Button */}
                    <button
                        type="button"
                        className="change-photo-btn"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        Change Profile Photo
                    </button>

                </div>

                {/* Employee Profile Information */}
                <div className="instagram-profile-info">

                    <div className="profile-top">

                        <h2>{employee.firstName}</h2>

                        <span className="employee-badge">
                            Employee
                        </span>

                        <button
                            className="edit-profile-btn"
                            onClick={() =>
                                navigate("/employee/edit-profile")
                            }
                        >
                            Edit Profile
                        </button>

                    </div>

                    <div className="profile-stats">

                        <div>
                            <strong>{employee.employeeId}</strong>
                            <span>Employee ID</span>
                        </div>

                        <div>
                            <strong>
                                {employee.department?.departmentName || "N/A"}
                            </strong>
                            <span>Department</span>
                        </div>

                    </div>

                    <div className="profile-bio">

                        <h3>{fullName}</h3>

                        <p>Vehicle Service Center Employee</p>

                        <p>{employee.emailId}</p>

                    </div>

                </div>

            </div>

            <hr className="profile-divider" />

            {/* Personal Information */}
            <div className="profile-details">

                <h3>Personal Information</h3>

                <div className="profile-detail-grid">

                    <div className="profile-detail">
                        <label>First Name</label>
                        <p>{employee.firstName || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Middle Name</label>
                        <p>{employee.middleName || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Last Name</label>
                        <p>{employee.lastName || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Phone Number</label>
                        <p>{employee.phone1 || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Alternate Phone</label>
                        <p>{employee.phone2 || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Email Address</label>
                        <p>{employee.emailId || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Date of Birth</label>
                        <p>{employee.dateOfBirth || "N/A"}</p>
                    </div>

                    <div className="profile-detail">
                        <label>Gender</label>
                        <p>{employee.gender || "N/A"}</p>
                    </div>

                </div>

            </div>

        </div>
    );
}

export default MyProfile;
