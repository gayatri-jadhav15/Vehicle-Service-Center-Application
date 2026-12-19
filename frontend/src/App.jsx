
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Login from "./pages/Login";
import AdminDashboard from "./admin/AdminDashboard";
import EmployeeDashboard from "./employee/EmployeeDashboard";

// Employee Management
import EmployeeList from "./admin/EmployeeList";
import AddEmployee from "./admin/AddEmployee";
import EditEmployee from "./admin/EditEmployee";

// Customer Management
import CustomerList from "./admin/CustomerList";
import AddCustomer from "./admin/AddCustomer";
import EditCustomer from "./admin/EditCustomer";

// Vehicle Management
import VehicleList from "./admin/VehicleList";
import AddVehicle from "./admin/AddVehicle";

// Service Job Card Management
import ServiceJobCardList from "./admin/ServiceJobCardList";
import AddServiceJobCard from "./admin/AddServiceJobCard";
import EditServiceJobCard from "./admin/EditServiceJobCard";

// Department Management
import DepartmentList from "./admin/DepartmentList";
import AddDepartment from "./admin/AddDepartment";
import EditDepartment from "./admin/EditDepartment";

// Salary Management
import SalaryList from "./admin/SalaryList";
import AddSalary from "./admin/AddSalary";
import GeneratePayslip from "./admin/GeneratePayslip";
import EditSalary from "./admin/EditSalary";

// Profile
import MyProfile from "./pages/MyProfile";
import EditProfile from "./pages/EditProfile";

// Employee Pages
import EmployeeServiceJobCardList from "./employee/EmployeeServiceJobCardList";
import EmployeeVehicleList from "./employee/EmployeeVehicleList";

// Components and Layout
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./layouts/AdminLayout";

import EmployeeCustomerList from "./employee/EmployeeCustomerList";
function App() {

    return (

        <BrowserRouter>

            <Routes>

                {/* LOGIN */}
                <Route
                    path="/"
                    element={<Login />}
                />

                {/* ADMIN LAYOUT */}
                <Route
                    element={
                        <ProtectedRoute allowedRole="Admin">
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        path="/admin-dashboard"
                        element={<AdminDashboard />}
                    />

                    {/* EMPLOYEE MANAGEMENT */}
                    <Route
                        path="/admin/employees"
                        element={<EmployeeList />}
                    />

                    <Route
                        path="/admin/add-employee"
                        element={<AddEmployee />}
                    />

                    <Route
                        path="/admin/edit-employee/:id"
                        element={<EditEmployee />}
                    />

                    {/* CUSTOMER MANAGEMENT */}
                    <Route
                        path="/admin/customers"
                        element={<CustomerList />}
                    />

                    <Route
                        path="/admin/add-customer"
                        element={<AddCustomer />}
                    />

                    <Route
                        path="/admin/edit-customer/:id"
                        element={<EditCustomer />}
                    />

                    {/* VEHICLE MANAGEMENT */}
                    <Route
                        path="/admin/vehicles"
                        element={<VehicleList />}
                    />

                    <Route
                        path="/admin/add-vehicle"
                        element={<AddVehicle />}
                    />

                    {/* SERVICE JOB CARD MANAGEMENT */}
                    <Route
                        path="/admin/service-job-cards"
                        element={<ServiceJobCardList />}
                    />

                    <Route
                        path="/admin/add-service-job-card"
                        element={<AddServiceJobCard />}
                    />

                    <Route
                        path="/admin/edit-service-job-card/:id"
                        element={<EditServiceJobCard />}
                    />

                    {/* DEPARTMENT MANAGEMENT */}
                    <Route
                        path="/admin/departments"
                        element={<DepartmentList />}
                    />

                    <Route
                        path="/admin/add-department"
                        element={<AddDepartment />}
                    />

                    <Route
                        path="/admin/edit-department/:id"
                        element={<EditDepartment />}
                    />

                    {/* SALARY MANAGEMENT */}
                    <Route
                        path="/admin/salaries"
                        element={<SalaryList />}
                    />

                    <Route
                        path="/admin/add-salary"
                        element={<AddSalary />}
                    />

                    <Route
                        path="/admin/generate-payslip"
                        element={<GeneratePayslip />}
                    />

                    <Route
                        path="/admin/edit-salary/:id"
                        element={<EditSalary />}
                    />

                </Route>

                {/* EMPLOYEE DASHBOARD */}
                <Route
                    path="/employee-dashboard"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <EmployeeDashboard />
                        </ProtectedRoute>
                    }
                />

                {/* EMPLOYEE PROFILE */}
                <Route
                    path="/employee/my-profile"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <MyProfile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/edit-profile"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <EditProfile />
                        </ProtectedRoute>
                    }
                />

                {/* EMPLOYEE SERVICE JOB CARDS */}
                <Route
                    path="/employee/service-job-cards"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <EmployeeServiceJobCardList />
                        </ProtectedRoute>
                    }
                />

                {/* EMPLOYEE VEHICLE DETAILS */}
                <Route
                    path="/employee/vehicles"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <EmployeeVehicleList />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/employee/customers"
                    element={
                        <ProtectedRoute allowedRole="Employee">
                            <EmployeeCustomerList />
                        </ProtectedRoute>
                    }
                />

            </Routes>

        </BrowserRouter>

    );
}

export default App;
