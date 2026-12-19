package com.tka.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.tka.model.Employee;
import com.tka.model.Login;
import com.tka.model.ServiceJobCard;
import com.tka.model.Department;

import com.tka.service.EmployeeService;
import com.tka.service.LoginService;
import com.tka.service.ServiceJobCardService;
import com.tka.service.DepartmentService;

import jakarta.servlet.http.HttpSession;
import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import org.springframework.web.multipart.MultipartFile;
@Controller
public class EmployeePageController {

	@Autowired
	private EmployeeService employeeService;

	@Autowired
	private LoginService loginService;

	@Autowired
	private DepartmentService departmentService;
	

	// Display Employee Page
	@GetMapping("/admin/employees")
	public String employeePage(HttpSession session, Model model) {

		if (session.getAttribute("loginId") == null
				|| !"Admin".equalsIgnoreCase((String) session.getAttribute("loginType"))) {
			return "redirect:/login";
		}

		model.addAttribute("employees", employeeService.getAllEmployees());

		model.addAttribute("loginList", loginService.getAllLogins());

		model.addAttribute("departmentList", departmentService.getAllDepartments());

		return "modules/employee";
	}

	// Save Employee
	@PostMapping("/admin/employee/save")
	public String saveEmployee(@ModelAttribute Employee employee, @RequestParam int loginId,
			@RequestParam int departmentId, HttpSession session) {

		if (session.getAttribute("loginId") == null
				|| !"Admin".equalsIgnoreCase((String) session.getAttribute("loginType"))) {
			return "redirect:/login";
		}

		Login login = loginService.getLoginById(loginId);
		Department department = departmentService.getDepartmentById(departmentId);

		employee.setLogin(login);
		employee.setDepartment(department);

		employeeService.saveEmployee(employee);

		return "redirect:/adminDashboard?section=employees";
	}

	// Edit Employee
	@GetMapping("/admin/employee/edit/{id}")
	public String editEmployee(@PathVariable int id, HttpSession session, Model model) {

		if (session.getAttribute("loginId") == null
				|| !"Admin".equalsIgnoreCase((String) session.getAttribute("loginType"))) {

			return "redirect:/login";
		}

		Employee employee = employeeService.getEmployeeById(id);

		model.addAttribute("employee", employee);

		model.addAttribute("loginList", loginService.getAllLogins());

		model.addAttribute("departmentList", departmentService.getAllDepartments());

		return "modules/editEmployee";
	}

	// update
	@PostMapping("/admin/employee/update")
	public String updateEmployee(@ModelAttribute Employee employee, @RequestParam int loginId,
			@RequestParam int departmentId, HttpSession session) {

		if (session.getAttribute("loginId") == null
				|| !"Admin".equalsIgnoreCase((String) session.getAttribute("loginType"))) {

			return "redirect:/login";
		}

		// Get existing employee
		Employee existingEmployee = employeeService.getEmployeeById(employee.getEmployeeId());

		if (existingEmployee == null) {
			return "redirect:/adminDashboard?section=employees";
		}

		// Update employee details
		existingEmployee.setFirstName(employee.getFirstName());
		existingEmployee.setMiddleName(employee.getMiddleName());
		existingEmployee.setLastName(employee.getLastName());
		existingEmployee.setPhone1(employee.getPhone1());
		existingEmployee.setPhone2(employee.getPhone2());
		existingEmployee.setEmailId(employee.getEmailId());
		existingEmployee.setDateOfBirth(employee.getDateOfBirth());
		existingEmployee.setGender(employee.getGender());

		// Update Login and Department relationships
		Login login = loginService.getLoginById(loginId);
		Department department = departmentService.getDepartmentById(departmentId);

		existingEmployee.setLogin(login);
		existingEmployee.setDepartment(department);

		employeeService.updateEmployee(existingEmployee);

		return "redirect:/adminDashboard?section=employees";
	}

	@GetMapping("/admin/employee/delete/{id}")
	public String deleteEmployee(@PathVariable int id, HttpSession session, RedirectAttributes redirectAttributes) {

		if (session.getAttribute("loginId") == null
				|| !"Admin".equalsIgnoreCase((String) session.getAttribute("loginType"))) {
			return "redirect:/login";
		}

		String message = employeeService.checkEmployeeDependencies(id);

		if (message != null) {
			redirectAttributes.addFlashAttribute("errorMessage", message);
		} else {
			employeeService.deleteEmployee(id);
			redirectAttributes.addFlashAttribute("successMessage", "Employee deleted successfully!");
		}

		return "redirect:/adminDashboard?section=employees";
	}
	

    // Display logged-in Employee Profile
    @GetMapping("/employee/myProfile")
    public String employeeProfile(HttpSession session, Model model) {

        if (session.getAttribute("loginId") == null ||
            !"Employee".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        int loginId = (int) session.getAttribute("loginId");

        Employee employee = employeeService.getEmployeeByLoginId(loginId);

        if (employee == null) {
            return "redirect:/login";
        }

        model.addAttribute("employee", employee);

        return "modules/employeeProfile";
    }


    // Upload or update Employee Profile Photo
    @PostMapping("/employee/profile/upload")
    public String uploadProfileImage(
            @RequestParam("profileImage") MultipartFile file,
            HttpSession session,
            RedirectAttributes redirectAttributes) {

        if (session.getAttribute("loginId") == null ||
            !"Employee".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        int loginId = (int) session.getAttribute("loginId");

        Employee employee = employeeService.getEmployeeByLoginId(loginId);

        if (employee == null) {
            return "redirect:/login";
        }

        try {

            employeeService.uploadProfileImage(
                employee.getEmployeeId(), file);

            redirectAttributes.addFlashAttribute(
                "successMessage",
                "Profile photo updated successfully!");

        } catch (IOException | RuntimeException e) {

            redirectAttributes.addFlashAttribute(
                "errorMessage",
                e.getMessage());
        }

        return "redirect:/employee/myProfile";
    }

	

}
