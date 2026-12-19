package com.tka.controller;

import com.tka.service.AdminService;
import com.tka.service.AddressService;
import com.tka.service.CustomerService;
import com.tka.service.DepartmentService;
import com.tka.service.EmployeeService;
import com.tka.service.LoginService;
import com.tka.service.SalaryService;
import com.tka.service.ServiceJobCardService;
import com.tka.service.VehicleService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import jakarta.servlet.http.HttpSession;

@Controller
public class DashboardController {

    @Autowired
    private CustomerService customerService;

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private ServiceJobCardService serviceJobCardService;

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private LoginService loginService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private SalaryService salaryService;

    @Autowired
    private AddressService addressService;

    @Autowired
    private AdminService adminService;


    @GetMapping("/adminDashboard")
    public String adminDashboard(
            HttpSession session,
            Model model,
            @RequestParam(defaultValue = "overview") String section,
            @RequestParam(defaultValue = "employee") String addressType) {

        // Admin Authentication

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        model.addAttribute("section", section);


        // Customer Management

        if ("customers".equals(section)) {

            model.addAttribute(
                "customers",
                customerService.getAllCustomers()
            );
        }


        // Vehicle Management

        if ("vehicles".equals(section)) {

            model.addAttribute(
                "vehicles",
                vehicleService.getAllVehicles()
            );

            model.addAttribute(
                "customerList",
                customerService.getAllCustomers()
            );
        }


        // Service Job Card Management

        if ("serviceJobCards".equals(section)) {

            model.addAttribute(
                "serviceJobCards",
                serviceJobCardService.getAllServiceJobCards()
            );

            model.addAttribute(
                "vehicles",
                vehicleService.getAllVehicles()
            );

            model.addAttribute(
                "customerList",
                customerService.getAllCustomers()
            );
            
            model.addAttribute(
            	    "employeeList",
            	    employeeService.getAllEmployees()
            	);
        }


        // Employee Management

        if ("employees".equals(section)) {

            model.addAttribute(
                "employees",
                employeeService.getAllEmployees()
            );

            model.addAttribute(
                "loginList",
                loginService.getAllLogins()
            );

            model.addAttribute(
                "departmentList",
                departmentService.getAllDepartments()
            );
        }


        // Department Management

        if ("departments".equals(section)) {

            model.addAttribute(
                "departments",
                departmentService.getAllDepartments()
            );
        }


     // Admin Management
     if ("admins".equals(section)) {

         model.addAttribute(
             "adminList",
             adminService.getAllAdmins()
         );

         model.addAttribute(
             "loginList",
             loginService.getAllLogins()
         );
     }

        // Salary Management

        if ("salaries".equals(section)) {

            model.addAttribute(
                "salaries",
                salaryService.getAllSalaries()
            );

            model.addAttribute(
                "employeeList",
                employeeService.getAllEmployees()
            );
        }


        // Address Management

        if ("addresses".equals(section)) {

            model.addAttribute("addressType", addressType);

            model.addAttribute(
                "addresses",
                addressService.getAllAddresses()
            );

            model.addAttribute(
                "employeeList",
                employeeService.getAllEmployees()
            );

            model.addAttribute(
                "adminList",
                adminService.getAllAdmins()
            );
        }


        return "adminDashboard";
    }


    // Employee Dashboard


    @GetMapping("/employeeDashboard")
    public String employeeDashboard(HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Employee".equalsIgnoreCase(
            (String) session.getAttribute("loginType")) ||
        session.getAttribute("employeeId") == null) {

        return "redirect:/login";
    }

    return "employeeDashboard";
}


}
