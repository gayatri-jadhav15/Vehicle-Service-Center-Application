
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function SalaryList() {

    const navigate = useNavigate();

    const [salaries, setSalaries] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSalaries();
    }, []);

    // Fetch All Salaries
    const fetchSalaries = async () => {
        try {
            const response = await api.get("/getAllSalaries");
            setSalaries(response.data);
        } catch (error) {
            console.error("Salary API Error:", error);
            alert("Unable to load salary records");
        } finally {
            setLoading(false);
        }
    };

    // Search Salary
    const filteredSalaries = salaries.filter((salary) => {

        const employeeName = salary.employeeName || "";
        const salaryMonth = salary.salaryMonth || "";
        const salaryId = String(salary.salaryId);

        const searchValue = search.toLowerCase();

        return (
            employeeName.toLowerCase().includes(searchValue) ||
            salaryMonth.toLowerCase().includes(searchValue) ||
            salaryId.includes(searchValue)
        );
    });

    // Delete Salary
    const deleteSalary = async (salaryId) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this salary?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await api.delete(`/deleteSalary/${salaryId}`);

            alert("Salary deleted successfully!");

            fetchSalaries();

        } catch (error) {

            console.error("Error deleting salary:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to delete salary!"
            );
        }
    };

    // Update Salary Payment Status
    const updateSalaryStatus = async (salaryId, currentStatus) => {

        const newStatus =
            currentStatus === "PAID" ? "PENDING" : "PAID";

        const confirmUpdate = window.confirm(
            `Are you sure you want to change salary status to ${newStatus}?`
        );

        if (!confirmUpdate) {
            return;
        }

        try {

            await api.put(
                `/updateSalaryStatus/${salaryId}/${newStatus}`
            );

            alert(`Salary status updated to ${newStatus}!`);

            fetchSalaries();

        } catch (error) {

            console.error("Error updating salary status:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Unable to update salary status!"
            );
        }
    };

    // Generate PDF Payslip
    const generatePDF = async (salaryId) => {

        try {
            const response = await api.get(
                `/generatePayslip/${salaryId}`
            );

            const data = response.data;
            const doc = new jsPDF();

            doc.setFontSize(20);
            doc.text("VEHICLE SERVICE CENTER", 105, 20, {
                align: "center"
            });

            doc.setFontSize(14);
            doc.text("EMPLOYEE SALARY PAYSLIP", 105, 30, {
                align: "center"
            });

            doc.setFontSize(11);

            doc.text(`Employee ID: ${data.employeeId}`, 14, 45);
            doc.text(`Employee Name: ${data.employeeName}`, 14, 53);
            doc.text(`Email: ${data.emailId}`, 14, 61);
            doc.text(`Department: ${data.departmentName}`, 14, 69);
            doc.text(`Salary Month: ${data.salaryMonth}`, 14, 77);

            doc.text(`Salary ID: ${data.salaryId}`, 120, 45);
            doc.text(`Credited Date: ${data.salaryCreditedDate}`, 120, 53);
            doc.text(`Payment Status: ${data.paymentStatus}`, 120, 61);

            autoTable(doc, {
                startY: 88,
                head: [[
                    "Earnings",
                    "Amount (Rs.)",
                    "Deductions",
                    "Amount (Rs.)"
                ]],
                body: [
                    ["Basic Salary", data.basicSalary, "Professional Tax", data.professionalTax],
                    ["HRA", data.hra, "Provident Fund", data.providentFund],
                    ["Travel Allowance", data.travelAllowance, "", ""],
                    ["Daily Allowance", data.dailyAllowance, "", ""],
                    ["Overtime", data.overtime, "", ""],
                    ["Bonus", data.bonus, "", ""]
                ],
                theme: "grid"
            });

            const finalY = doc.lastAutoTable.finalY + 12;

            doc.setFontSize(12);

            doc.text(
                `Gross Salary: Rs. ${Number(data.grossSalary).toFixed(2)}`,
                14,
                finalY
            );

            doc.text(
                `Net Salary: Rs. ${Number(data.netSalary).toFixed(2)}`,
                14,
                finalY + 10
            );

            doc.setFontSize(10);

            doc.text(
                "This is a computer-generated payslip.",
                105,
                finalY + 25,
                { align: "center" }
            );

            doc.save(`Payslip_${data.employeeId}_${data.salaryId}.pdf`);

        } catch (error) {
            console.error("PDF Error:", error);
            alert("Unable to generate payslip");
        }
    };

    if (loading) {
        return <h3>Loading Salary Records...</h3>;
    }

    return (
        <div className="salary-page">

            <div className="salary-header">
                <div>
                    <h2>Salary Management</h2>
                    <p>Manage employee salaries and payment records</p>
                </div>

                <button
                    className="salary-add-btn"
                    onClick={() => navigate("/admin/add-salary")}
                >
                    + Add New Salary
                </button>
            </div>

            <div className="salary-card">

                <h4>All Employee Salaries</h4>

                {/* SEARCH */}
                <input
                    type="text"
                    className="salary-search"
                    placeholder="Search by Employee Name, Salary Month or Salary ID"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />

                <div className="table-responsive">

                    <table className="salary-table">

                        <thead>
                            <tr>
                                <th>Salary ID</th>
                                <th>Employee ID</th>
                                <th>Employee Name</th>
                                <th>Salary Month</th>
                                <th>Gross Salary</th>
                                <th>Net Salary</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredSalaries.length === 0 ? (
                                <tr>
                                    <td colSpan="8" className="text-center">
                                        No Salary Records Found
                                    </td>
                                </tr>
                            ) : (
                                filteredSalaries.map((salary) => (

                                    <tr key={salary.salaryId}>

                                        <td>{salary.salaryId}</td>
                                        <td>{salary.employeeId}</td>
                                        <td>{salary.employeeName}</td>
                                        <td>{salary.salaryMonth || "-"}</td>
                                        <td>₹{salary.grossSalary}</td>
                                        <td>₹{salary.netSalary}</td>

                                        <td>
                                            <span
                                                className={
                                                    salary.paymentStatus === "PAID"
                                                        ? "badge bg-success"
                                                        : "badge bg-warning text-dark"
                                                }
                                            >
                                                {salary.paymentStatus || "PENDING"}
                                            </span>
                                        </td>

                                        <td>

                                            {/* EDIT BUTTON */}
                                            <button
                                                className="salary-btn salary-edit"
                                                onClick={() =>
                                                    navigate(`/admin/edit-salary/${salary.salaryId}`)
                                                }
                                            >
                                                Edit
                                            </button>

                                            {/* GENERATE PAYSLIP */}
                                            <button
                                                className="salary-btn salary-pdf"
                                                onClick={() =>
                                                    generatePDF(salary.salaryId)
                                                }
                                            >
                                                Generate Payslip
                                            </button>

                                            {/* DELETE BUTTON */}
                                            <button
                                                className="salary-btn salary-delete"
                                                onClick={() =>
                                                    deleteSalary(salary.salaryId)
                                                }
                                            >
                                                Delete
                                            </button>

                                            {/* UPDATE PAYMENT STATUS */}
                                            <button
                                                className={
                                                    salary.paymentStatus === "PAID"
                                                        ? "salary-btn salary-status"
                                                        : "salary-btn salary-status"
                                                }
                                                onClick={() =>
                                                    updateSalaryStatus(
                                                        salary.salaryId,
                                                        salary.paymentStatus || "PENDING"
                                                    )
                                                }
                                            >
                                                {salary.paymentStatus === "PAID"
                                                    ? "Mark as Pending"
                                                    : "Mark as Paid"}
                                            </button>

                                        </td>

                                    </tr>

                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

        </div>
    );
}

export default SalaryList;
