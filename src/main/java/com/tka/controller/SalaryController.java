
package com.tka.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.dto.PayslipDTO;
import com.tka.dto.SalaryListDTO;
import com.tka.model.Salary;
import com.tka.service.SalaryService;

@Controller
public class SalaryController {

    @Autowired
    private SalaryService salaryService;

    // Insert Salary
    @PostMapping("/saveSalary")
    @ResponseBody
    public Salary saveSalary(@RequestBody Salary salary) {
        return salaryService.saveSalary(salary);
    }

    // Get All Salaries with Employee Details
    @GetMapping("/getAllSalaries")
    @ResponseBody
    public List<SalaryListDTO> getAllSalaries() {
        return salaryService.getAllSalaries();
    }

    // Get Salary By ID
    @GetMapping("/getSalaryById/{id}")
    @ResponseBody
    public Salary getSalaryById(@PathVariable int id) {
        return salaryService.getSalaryById(id);
    }

    // Update Salary
    @PutMapping("/updateSalary")
    @ResponseBody
    public Salary updateSalary(@RequestBody Salary salary) {
        return salaryService.updateSalary(salary);
    }

    // Get Salary By Employee
    @GetMapping("/getSalaryByEmployee/{employeeId}")
    @ResponseBody
    public List<Salary> getSalaryByEmployee(
            @PathVariable int employeeId) {

        return salaryService.getSalaryByEmployee(employeeId);
    }

    // Update Payment Status
    @PutMapping("/updateSalaryStatus/{id}/{status}")
    @ResponseBody
    public Salary updatePaymentStatus(
            @PathVariable int id,
            @PathVariable String status) {

        return salaryService.updatePaymentStatus(id, status);
    }

    // Delete Salary
    @DeleteMapping("/deleteSalary/{id}")
    @ResponseBody
    public ResponseEntity<String> deleteSalary(@PathVariable int id) {

        try {
            salaryService.deleteSalary(id);
            return ResponseEntity.ok("Salary deleted successfully!");

        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    // Generate Payslip
    @GetMapping("/generatePayslip/{salaryId}")
    @ResponseBody
    public PayslipDTO generatePayslip(@PathVariable int salaryId) {

        return salaryService.generatePayslip(salaryId);
    }
}
