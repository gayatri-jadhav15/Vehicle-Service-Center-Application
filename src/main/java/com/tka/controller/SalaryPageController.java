package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Salary;
import com.tka.model.Employee;
import com.tka.service.SalaryService;
import com.tka.service.EmployeeService;

import jakarta.servlet.http.HttpSession;

@Controller
public class SalaryPageController {

    @Autowired
    private SalaryService salaryService;

    @Autowired
    private EmployeeService employeeService;

    // Open Salary Management page
    @GetMapping("/admin/salaries")
    public String salaryPage(HttpSession session, Model model) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        model.addAttribute("salaries", salaryService.getAllSalaries());
        model.addAttribute("employeeList", employeeService.getAllEmployees());

        return "modules/salary";
    }

    // Save salary
    @PostMapping("/admin/salary/save")
    public String saveSalary(
            @ModelAttribute Salary salary,
            @RequestParam int employeeId,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        Employee employee = employeeService.getEmployeeById(employeeId);
        salary.setEmployee(employee);

        salaryService.saveSalary(salary);

        return "redirect:/adminDashboard?section=salaries";
    }
    

    //edit
  @GetMapping("/admin/salary/edit/{id}")
  public String editSalary(
        @PathVariable int id,
        HttpSession session,
        Model model) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    Salary salary = salaryService.getSalaryById(id);

    if (salary == null) {
        return "redirect:/adminDashboard?section=salaries";
    }

    model.addAttribute("salary", salary);

    model.addAttribute("employeeList",
            employeeService.getAllEmployees());

    return "modules/editSalary";
}
  
  

@PostMapping("/admin/salary/update")
public String updateSalary(
        @ModelAttribute Salary salary,
        @RequestParam int employeeId,
        HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    // Fetch existing salary
    Salary existingSalary =
            salaryService.getSalaryById(salary.getSalaryId());

    if (existingSalary == null) {
        return "redirect:/adminDashboard?section=salaries";
    }

    // Update salary details
    existingSalary.setBasicSalary(salary.getBasicSalary());
    existingSalary.setHra(salary.getHra());
    existingSalary.setTravelAllowance(salary.getTravelAllowance());
    existingSalary.setDailyAllowance(salary.getDailyAllowance());
    existingSalary.setOvertime(salary.getOvertime());
    existingSalary.setBonus(salary.getBonus());
    existingSalary.setGrossSalary(salary.getGrossSalary());
    existingSalary.setProfessionalTax(salary.getProfessionalTax());
    existingSalary.setProvidentFund(salary.getProvidentFund());
    existingSalary.setNetSalary(salary.getNetSalary());
    existingSalary.setSalaryCreditedDate(salary.getSalaryCreditedDate());

    // Update employee relationship
    Employee employee = employeeService.getEmployeeById(employeeId);
    existingSalary.setEmployee(employee);

    salaryService.updateSalary(existingSalary);

    return "redirect:/adminDashboard?section=salaries";
}


  //delete
  @GetMapping("/admin/salary/delete/{id}")
  public String deleteSalary(
        @PathVariable int id,
        HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    salaryService.deleteSalary(id);

    return "redirect:/adminDashboard?section=salaries";
}


}

