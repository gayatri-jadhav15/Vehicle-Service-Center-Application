
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditSalary() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [salary, setSalary] = useState({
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

    const [loading, setLoading] = useState(true);

    // Fetch existing salary details
    useEffect(() => {

        api.get(`/getSalaryById/${id}`)
            .then((response) => {

                const data = response.data;

                setSalary({
                    basicSalary: data.basicSalary ?? "",
                    hra: data.hra ?? "",
                    travelAllowance: data.travelAllowance ?? "",
                    dailyAllowance: data.dailyAllowance ?? "",
                    overtime: data.overtime ?? "",
                    bonus: data.bonus ?? "",
                    professionalTax: data.professionalTax ?? "",
                    providentFund: data.providentFund ?? "",
                    salaryMonth: data.salaryMonth ?? "",
                    salaryCreditedDate: data.salaryCreditedDate ?? "",
                    paymentStatus: data.paymentStatus ?? "PENDING"
                });

                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching salary:", error);
                alert("Unable to load salary details!");
                setLoading(false);
            });

    }, [id]);


    // Handle input changes
    const handleChange = (e) => {

        const { name, value } = e.target;

        setSalary({
            ...salary,
            [name]: value
        });
    };


    // Calculate Gross Salary
    const basic = Number(salary.basicSalary) || 0;
    const hra = Number(salary.hra) || 0;
    const travel = Number(salary.travelAllowance) || 0;
    const daily = Number(salary.dailyAllowance) || 0;
    const overtime = Number(salary.overtime) || 0;
    const bonus = Number(salary.bonus) || 0;

    const grossSalary =
        basic + hra + travel + daily + overtime + bonus;


    // Calculate Net Salary
    const tax = Number(salary.professionalTax) || 0;
    const pf = Number(salary.providentFund) || 0;

    const netSalary = grossSalary - tax - pf;


    // Update Salary
    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!salary.salaryMonth || !salary.salaryCreditedDate) {
            alert("Please enter salary month and credited date!");
            return;
        }

        if (netSalary < 0) {
            alert("Net salary cannot be negative!");
            return;
        }

        const updatedSalary = {
            salaryId: Number(id),

            basicSalary: basic,
            hra: hra,
            travelAllowance: travel,
            dailyAllowance: daily,
            overtime: overtime,
            bonus: bonus,

            grossSalary: grossSalary,

            professionalTax: tax,
            providentFund: pf,

            netSalary: netSalary,

            salaryMonth: salary.salaryMonth,
            salaryCreditedDate: salary.salaryCreditedDate,
            paymentStatus: salary.paymentStatus
        };

        try {

            await api.put("/updateSalary", updatedSalary);

            alert("Salary updated successfully!");

            navigate("/admin/salaries");

        } catch (error) {

            console.error("Error updating salary:", error);

            alert(
                error.response?.data?.message ||
                error.response?.data ||
                "Error updating salary!"
            );
        }
    };


    if (loading) {
        return <h4 className="text-center mt-4">Loading salary details...</h4>;
    }


    return (

        <div className="container mt-4">

            <h2 className="mb-4">Edit Salary</h2>

            <form onSubmit={handleSubmit}>

                <div className="row">

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Basic Salary</label>
                        <input
                            type="number"
                            name="basicSalary"
                            className="form-control"
                            value={salary.basicSalary}
                            onChange={handleChange}
                            min="0"
                            required
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">HRA</label>
                        <input
                            type="number"
                            name="hra"
                            className="form-control"
                            value={salary.hra}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Travel Allowance</label>
                        <input
                            type="number"
                            name="travelAllowance"
                            className="form-control"
                            value={salary.travelAllowance}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Daily Allowance</label>
                        <input
                            type="number"
                            name="dailyAllowance"
                            className="form-control"
                            value={salary.dailyAllowance}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Overtime</label>
                        <input
                            type="number"
                            name="overtime"
                            className="form-control"
                            value={salary.overtime}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Bonus</label>
                        <input
                            type="number"
                            name="bonus"
                            className="form-control"
                            value={salary.bonus}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Professional Tax</label>
                        <input
                            type="number"
                            name="professionalTax"
                            className="form-control"
                            value={salary.professionalTax}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Provident Fund</label>
                        <input
                            type="number"
                            name="providentFund"
                            className="form-control"
                            value={salary.providentFund}
                            onChange={handleChange}
                            min="0"
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Salary Month</label>
                        <input
                            type="month"
                            name="salaryMonth"
                            className="form-control"
                            value={salary.salaryMonth}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Salary Credited Date</label>
                        <input
                            type="date"
                            name="salaryCreditedDate"
                            className="form-control"
                            value={salary.salaryCreditedDate}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className="col-md-6 mb-3">
                        <label className="form-label">Payment Status</label>
                        <select
                            name="paymentStatus"
                            className="form-select"
                            value={salary.paymentStatus}
                            onChange={handleChange}
                        >
                            <option value="PENDING">PENDING</option>
                            <option value="PAID">PAID</option>
                        </select>
                    </div>

                </div>


                <hr />

                <h5>Salary Calculation</h5>

                <div className="row">

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Gross Salary</label>
                        <input
                            type="number"
                            className="form-control"
                            value={grossSalary.toFixed(2)}
                            readOnly
                        />
                    </div>

                    <div className="col-md-6 mb-3">
                        <label className="form-label">Net Salary</label>
                        <input
                            type="number"
                            className="form-control"
                            value={netSalary.toFixed(2)}
                            readOnly
                        />
                    </div>

                </div>


                <button type="submit" className="btn btn-primary me-2">
                    Update Salary
                </button>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/admin/salaries")}
                >
                    Cancel
                </button>

            </form>

        </div>
    );
}

export default EditSalary;
