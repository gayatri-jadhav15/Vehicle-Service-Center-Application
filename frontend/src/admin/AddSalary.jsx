
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../assets/Dashboard.css";

function AddSalary() {

    const navigate = useNavigate();

    const [employees, setEmployees] = useState([]);

    const [salary, setSalary] = useState({
        employeeId: "",
        basicSalary: "",
        hra: "",
        travelAllowance: "",
        dailyAllowance: "",
        overtime: "",
        bonus: "",
        professionalTax: "",
        providentFund: "",
        salaryMonth: "",
        salaryCreditedDate: "",
        paymentStatus: "PENDING"
    });

    useEffect(() => {
        fetchEmployees();
    }, []);

    const fetchEmployees = async () => {
        try {
            const response = await api.get("/getAllEmployees");
            setEmployees(response.data);
        } catch (error) {
            console.error("Error fetching employees:", error);
            alert("Unable to load employees!");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;

        setSalary({
            ...salary,
            [name]: value
        });
    };

    const basic = Number(salary.basicSalary) || 0;
    const hra = Number(salary.hra) || 0;
    const travel = Number(salary.travelAllowance) || 0;
    const daily = Number(salary.dailyAllowance) || 0;
    const overtime = Number(salary.overtime) || 0;
    const bonus = Number(salary.bonus) || 0;
    const tax = Number(salary.professionalTax) || 0;
    const pf = Number(salary.providentFund) || 0;

    const grossSalary =
        basic + hra + travel + daily + overtime + bonus;

    const netSalary = grossSalary - tax - pf;

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (netSalary < 0) {
            alert("Net salary cannot be negative!");
            return;
        }

        try {
            const employee = employees.find(
                emp => emp.employeeId === Number(salary.employeeId)
            );

            if (!employee) {
                alert("Please select a valid employee!");
                return;
            }

            await api.post("/saveSalary", {
                ...salary,
                employee: {
                    employeeId: Number(salary.employeeId)
                },
                basicSalary: basic,
                hra: hra,
                travelAllowance: travel,
                dailyAllowance: daily,
                overtime: overtime,
                bonus: bonus,
                grossSalary: grossSalary,
                professionalTax: tax,
                providentFund: pf,
                netSalary: netSalary
            });

            alert("Salary added successfully!");

            navigate("/admin/salaries");

        } catch (error) {
            console.error("Error adding salary:", error);

            alert(
                error.response?.data?.message ||
                "Unable to add salary. Please try again."
            );
        }
    };

    return (
        <div className="dashboard-container">

            <div className="dashboard-content">

                <h1>Add New Salary</h1>
                <p>Enter employee salary details.</p>

                <form onSubmit={handleSubmit}>

                    <label>Select Employee</label>

                    <select
                        name="employeeId"
                        value={salary.employeeId}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Employee</option>

                        {employees.map((emp) => (
                            <option
                                key={emp.employeeId}
                                value={emp.employeeId}
                            >
                                {emp.firstName} {emp.middleName || ""} {emp.lastName}
                                {" - ID: "}{emp.employeeId}
                            </option>
                        ))}
                    </select>

                    <h2>Earnings</h2>

                    <label>Basic Salary</label>
                    <input type="number" name="basicSalary"
                        value={salary.basicSalary} onChange={handleChange}
                        min="0" step="0.01" required />

                    <label>HRA</label>
                    <input type="number" name="hra"
                        value={salary.hra} onChange={handleChange}
                        min="0" step="0.01" />

                    <label>Travel Allowance</label>
                    <input type="number" name="travelAllowance"
                        value={salary.travelAllowance} onChange={handleChange}
                        min="0" step="0.01" />

                    <label>Daily Allowance</label>
                    <input type="number" name="dailyAllowance"
                        value={salary.dailyAllowance} onChange={handleChange}
                        min="0" step="0.01" />

                    <label>Overtime</label>
                    <input type="number" name="overtime"
                        value={salary.overtime} onChange={handleChange}
                        min="0" step="0.01" />

                    <label>Bonus</label>
                    <input type="number" name="bonus"
                        value={salary.bonus} onChange={handleChange}
                        min="0" step="0.01" />

                    <h2>Deductions</h2>

                    <label>Professional Tax</label>
                    <input type="number" name="professionalTax"
                        value={salary.professionalTax} onChange={handleChange}
                        min="0" step="0.01" />

                    <label>Provident Fund</label>
                    <input type="number" name="providentFund"
                        value={salary.providentFund} onChange={handleChange}
                        min="0" step="0.01" />

                    <h2>Salary Calculation</h2>

                    <p>Gross Salary: ₹{grossSalary.toFixed(2)}</p>
                    <p>Net Salary: ₹{netSalary.toFixed(2)}</p>

                    <h2>Salary Details</h2>

                    <label>Salary Month</label>
                    <input
                        type="text"
                        name="salaryMonth"
                        placeholder="Example: December 2026"
                        value={salary.salaryMonth}
                        onChange={handleChange}
                        required
                    />

                    <label>Salary Credited Date</label>
                    <input
                        type="date"
                        name="salaryCreditedDate"
                        value={salary.salaryCreditedDate}
                        onChange={handleChange}
                    />

                    <button type="submit">
                        Save Salary
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate("/admin/salaries")}
                    >
                        Cancel
                    </button>

                </form>

            </div>
        </div>
    );
}

export default AddSalary;
