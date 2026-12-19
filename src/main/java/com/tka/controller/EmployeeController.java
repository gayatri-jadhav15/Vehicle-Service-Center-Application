package com.tka.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Employee;
import com.tka.service.EmployeeService;
import com.tka.dto.EmployeeRequest;
@Controller
public class EmployeeController {

    @Autowired
    private EmployeeService employeeService;

    // Save Employee
    @PostMapping("/saveEmployee")
    @ResponseBody
    public Employee saveEmployee(@RequestBody Employee employee) {
        return employeeService.saveEmployee(employee);
    }

    // Get All Employees
    @GetMapping("/getAllEmployees")
    @ResponseBody
    public List<Employee> getAllEmployees() {
        return employeeService.getAllEmployees();
    }

    // Get Employee By ID
    @GetMapping("/getEmployeeById/{id}")
    @ResponseBody
    public Employee getEmployeeById(@PathVariable int id) {
        return employeeService.getEmployeeById(id);
    }

    // Update Employee
    @PutMapping("/updateEmployee")
    @ResponseBody
    public Employee updateEmployee(@RequestBody Employee employee) {
        return employeeService.updateEmployee(employee);
    }

    // Delete Employee
    @DeleteMapping("/deleteEmployee/{id}")
    @ResponseBody
    public String deleteEmployee(@PathVariable int id) {
        employeeService.deleteEmployee(id);
        return "Employee deleted successfully!";
    }
    
 // Create Employee with Login Account
    @PostMapping("/createEmployee")
    @ResponseBody
    public Employee createEmployee(@RequestBody EmployeeRequest request) {
        return employeeService.createEmployee(request);
    }
}

