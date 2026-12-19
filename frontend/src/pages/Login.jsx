import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Login.css";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {

        e.preventDefault();
        setError("");

        if (username.trim() === "") {
            setError("Please enter username");
            return;
        }

        if (password.trim() === "") {
            setError("Please enter password");
            return;
        }

        try {
            setLoading(true);

            const response = await api.post("/api/auth/login", {
                username: username,
                password: password
            });

            if (response.data.success) {

                if (response.data.role === "Admin") {
                    navigate("/admin-dashboard");
                }

                else if (response.data.role === "Employee") {
                    navigate("/employee-dashboard");
                }

            } else {
                setError(response.data.message);
            }

        } catch (err) {
            setError("Unable to connect to server. Please try again.");
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <h1>AUTOCARE</h1>
                <h2>Login</h2>

                <form onSubmit={handleLogin}>

                    <label>Username</label>

                    <input
                        type="text"
                        placeholder="Enter username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    {error && (
                        <p style={{ color: "red", marginBottom: "15px" }}>
                            {error}
                        </p>
                    )}

                    <button type="submit" disabled={loading}>
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;