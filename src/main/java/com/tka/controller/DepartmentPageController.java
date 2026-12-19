package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.tka.model.Department;
import com.tka.service.DepartmentService;

import jakarta.servlet.http.HttpSession;
import org.springframework.ui.Model;

@Controller
public class DepartmentPageController {

    @Autowired
    private DepartmentService departmentService;

    // Save Department
    @PostMapping("/admin/department/save")
    public String saveDepartment(
            @ModelAttribute Department department,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        departmentService.saveDepartment(department);

        return "redirect:/adminDashboard?section=departments";
    }


    // Edit Department
    @GetMapping("/admin/department/edit/{id}")
    public String editDepartment(
            @PathVariable int id,
            Model model,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        Department department =
                departmentService.getDepartmentById(id);

        if (department == null) {
            return "redirect:/adminDashboard?section=departments";
        }

        model.addAttribute("department", department);

        return "modules/editDepartment";
    }


    // Update Department
    @PostMapping("/admin/department/update")
    public String updateDepartment(
            @ModelAttribute Department department,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        departmentService.updateDepartment(department);

        return "redirect:/adminDashboard?section=departments";
    }


    // Delete Department
    @PostMapping("/admin/department/delete/{id}")
    public String deleteDepartment(
            @PathVariable int id,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        departmentService.deleteDepartment(id);

        return "redirect:/adminDashboard?section=departments";
    }

}
