
package com.tka.controller;

import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.tka.dto.LoginRequest;
import com.tka.model.Employee;
import com.tka.model.Login;
import com.tka.service.EmployeeService;
import com.tka.service.LoginService;

import jakarta.servlet.http.HttpSession;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	@Autowired
	private LoginService loginService;

	@Autowired
	private EmployeeService employeeService;

	// React Login API
	@PostMapping("/login")
	public Map<String, Object> login(@RequestBody LoginRequest request, HttpSession session) {

		Map<String, Object> response = new HashMap<>();

		Login login = loginService.getLoginByUsername(request.getUsername());

		// Check username and password
		if (login == null || !login.getPassword().equals(request.getPassword())) {

			response.put("success", false);
			response.put("message", "Invalid Username or Password");

			return response;
		}

		// Admin Login
		if ("Admin".equalsIgnoreCase(login.getLoginType())) {

			session.setAttribute("loginId", login.getLoginId());
			session.setAttribute("username", login.getUsername());
			session.setAttribute("loginType", login.getLoginType());

			response.put("success", true);
			response.put("message", "Admin Login Successful");
			response.put("role", "Admin");
			response.put("username", login.getUsername());

			return response;
		}

		// Employee Login
		else if ("Employee".equalsIgnoreCase(login.getLoginType())) {

			Employee employee = employeeService.getEmployeeByLoginId(login.getLoginId());

			// Check Employee Profile
			if (employee == null) {

				response.put("success", false);
				response.put("message", "Employee profile not found!");

				return response;
			}

			// Store Employee Details in Session
			session.setAttribute("loginId", login.getLoginId());
			session.setAttribute("username", login.getUsername());
			session.setAttribute("loginType", login.getLoginType());
			session.setAttribute("employeeId", employee.getEmployeeId());

			// Send Employee Details to React
			response.put("success", true);
			response.put("message", "Employee Login Successful");
			response.put("role", "Employee");
			response.put("employeeId", employee.getEmployeeId());
			response.put("username", login.getUsername());

			return response;
		}

		response.put("success", false);
		response.put("message", "Invalid Login Type");

		return response;
	}

	// Check Logged-in User
	@GetMapping("/check")
	public Map<String, Object> checkSession(HttpSession session) {

		Map<String, Object> response = new HashMap<>();

		String username = (String) session.getAttribute("username");

		String loginType = (String) session.getAttribute("loginType");

		if (username == null || loginType == null) {

			response.put("authenticated", false);
			response.put("message", "Please login first");

			return response;
		}

		response.put("authenticated", true);
		response.put("username", username);
		response.put("role", loginType);

		// Return Employee ID
		if ("Employee".equalsIgnoreCase(loginType)) {

			response.put("employeeId", session.getAttribute("employeeId"));
		}

		return response;
	}

	// React Logout API
	@PostMapping("/logout")
	public Map<String, Object> logout(HttpSession session) {

		session.invalidate();

		Map<String, Object> response = new HashMap<>();

		response.put("success", true);
		response.put("message", "Logout Successful");

		return response;
	}
	
	

@PutMapping("/update-my-profile")
public Map<String, Object> updateMyProfile(
        @RequestBody Employee updatedEmployee,
        HttpSession session) {

    Map<String, Object> response = new HashMap<>();

    String loginType = (String) session.getAttribute("loginType");
    Integer employeeId = (Integer) session.getAttribute("employeeId");

    if (!"Employee".equalsIgnoreCase(loginType) || employeeId == null) {
        response.put("success", false);
        response.put("message", "Please login as an employee!");
        return response;
    }

    try {
        Employee employee = employeeService.updateMyProfile(
                employeeId, updatedEmployee);

        response.put("success", true);
        response.put("message", "Profile updated successfully!");
        response.put("employee", employee);

    } catch (Exception e) {
        response.put("success", false);
        response.put("message", e.getMessage());
    }

    return response;
}


@PostMapping("/upload-my-profile-image")
public Map<String, Object> uploadMyProfileImage(
        @RequestParam("file") MultipartFile file,
        HttpSession session) {

    Map<String, Object> response = new HashMap<>();

    String loginType = (String) session.getAttribute("loginType");
    Integer employeeId = (Integer) session.getAttribute("employeeId");

    if (!"Employee".equalsIgnoreCase(loginType) || employeeId == null) {
        response.put("success", false);
        response.put("message", "Please login as an employee!");
        return response;
    }

    try {
        Employee employee = employeeService.uploadProfileImage(employeeId, file);

        response.put("success", true);
        response.put("message", "Profile photo updated successfully!");
        response.put("profileImage", employee.getProfileImage());

    } catch (Exception e) {
        response.put("success", false);
        response.put("message", e.getMessage());
    }

    return response;
}


	@GetMapping("/my-profile")
	public Map<String, Object> getMyProfile(HttpSession session) {

	    Map<String, Object> response = new HashMap<>();

	    String loginType = (String) session.getAttribute("loginType");
	    Integer employeeId = (Integer) session.getAttribute("employeeId");

	    if (!"Employee".equalsIgnoreCase(loginType) || employeeId == null) {
	        response.put("success", false);
	        response.put("message", "Please login as an employee!");
	        return response;
	    }

	    Employee employee = employeeService.getEmployeeById(employeeId);

	    if (employee == null) {
	        response.put("success", false);
	        response.put("message", "Employee not found!");
	        return response;
	    }

	    response.put("success", true);
	    response.put("employee", employee);

	    return response;
	}
}
