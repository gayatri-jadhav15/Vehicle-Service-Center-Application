package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.tka.model.Employee;
import com.tka.model.Login;
import com.tka.service.EmployeeService;
import com.tka.service.LoginService;

import jakarta.servlet.http.HttpSession;

@Controller
public class LoginController {

    @Autowired
    private LoginService loginService;
    
    @Autowired
    private EmployeeService employeeService;
    
    // Open Login Page
    @GetMapping("/login")
    public String loginPage() {
        return "login";
    }

    // Verify Login

@PostMapping("/login")
public String validateLogin(
        @RequestParam String username,
        @RequestParam String password,
        HttpSession session,
        Model model) {

    Login login = loginService.getLoginByUsername(username);

    if (login != null && login.getPassword().equals(password)) {

        // Admin Login
        if ("Admin".equalsIgnoreCase(login.getLoginType())) {

            session.setAttribute("loginId", login.getLoginId());
            session.setAttribute("username", login.getUsername());
            session.setAttribute("loginType", login.getLoginType());

            return "redirect:/adminDashboard";
        }

        // Employee Login
        else if ("Employee".equalsIgnoreCase(login.getLoginType())) {

            Employee employee =
                    employeeService.getEmployeeByLoginId(login.getLoginId());

            // Check Employee profile exists
            if (employee == null) {
                model.addAttribute("error",
                        "Employee profile not found!");
                return "login";
            }

            session.setAttribute("loginId", login.getLoginId());
            session.setAttribute("username", login.getUsername());
            session.setAttribute("loginType", login.getLoginType());

            // Store Employee ID
            session.setAttribute("employeeId", employee.getEmployeeId());

            return "redirect:/employeeDashboard";
        }
    }

    model.addAttribute("error", "Invalid Username or Password");
    return "login";
}

    // Logout
    @GetMapping("/logout")
    public String logout(HttpSession session) {
        session.invalidate();
        return "redirect:/login";
    }
}

