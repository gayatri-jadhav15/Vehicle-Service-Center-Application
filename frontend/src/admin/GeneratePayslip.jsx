
import React, { useState } from "react";
import api from "../services/api";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

function GeneratePayslip() {

    const [salaryId, setSalaryId] = useState("");
    const [loading, setLoading] = useState(false);

    const generatePDF = async () => {

        if (!salaryId) {
            alert("Please enter Salary ID");
            return;
        }

        try {
            setLoading(true);

            const response = await api.get(
                `/generatePayslip/${salaryId}`
            );

            const data = response.data;

            const doc = new jsPDF();

            // Company Heading
            doc.setFontSize(20);
            doc.text("VEHICLE SERVICE CENTER", 105, 20, {
                align: "center"
            });

            doc.setFontSize(14);
            doc.text("EMPLOYEE SALARY PAYSLIP", 105, 30, {
                align: "center"
            });

            // Employee Details
            doc.setFontSize(11);

            doc.text(`Employee ID: ${data.employeeId}`, 14, 45);
            doc.text(`Employee Name: ${data.employeeName}`, 14, 53);
            doc.text(`Email: ${data.emailId}`, 14, 61);
            doc.text(`Department: ${data.departmentName}`, 14, 69);
            doc.text(`Salary Month: ${data.salaryMonth}`, 14, 77);
            doc.text(`Salary ID: ${data.salaryId}`, 120, 45);
            doc.text(`Credited Date: ${data.salaryCreditedDate}`, 120, 53);
            doc.text(`Payment Status: ${data.paymentStatus}`, 120, 61);

            // Earnings and Deductions
            autoTable(doc, {
                startY: 88,
                head: [["Earnings", "Amount (Rs.)", "Deductions", "Amount (Rs.)"]],
                body: [
                    [
                        "Basic Salary", data.basicSalary,
                        "Professional Tax", data.professionalTax
                    ],
                    [
                        "HRA", data.hra,
                        "Provident Fund", data.providentFund
                    ],
                    [
                        "Travel Allowance", data.travelAllowance,
                        "", ""
                    ],
                    [
                        "Daily Allowance", data.dailyAllowance,
                        "", ""
                    ],
                    [
                        "Overtime", data.overtime,
                        "", ""
                    ],
                    [
                        "Bonus", data.bonus,
                        "", ""
                    ]
                ],
                theme: "grid"
            });

            // Salary Summary
            let finalY = doc.lastAutoTable.finalY + 12;

            doc.setFontSize(12);

            doc.text(
                `Gross Salary: Rs. ${data.grossSalary.toFixed(2)}`,
                14,
                finalY
            );

            doc.text(
                `Net Salary: Rs. ${data.netSalary.toFixed(2)}`,
                14,
                finalY + 10
            );

            // Footer
            doc.setFontSize(10);

            doc.text(
                "This is a computer-generated payslip.",
                105,
                finalY + 25,
                { align: "center" }
            );

            // Download PDF
            doc.save(`Payslip_${data.employeeId}_${data.salaryMonth}.pdf`);

        } catch (error) {
            console.error("Payslip Error:", error);
            alert("Unable to generate payslip. Please check Salary ID.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">

            <h2>Generate Employee Payslip</h2>

            <div className="card p-4 mt-3">

                <label>Enter Salary ID</label>

                <input
                    type="number"
                    className="form-control mt-2"
                    value={salaryId}
                    onChange={(e) => setSalaryId(e.target.value)}
                    placeholder="Enter Salary ID"
                />

                <button
                    className="btn btn-primary mt-3"
                    onClick={generatePDF}
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Generate PDF Payslip"}
                </button>

            </div>

        </div>
    );
}

export default GeneratePayslip;
