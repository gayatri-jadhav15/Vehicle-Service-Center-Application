
package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Admin;
import com.tka.model.Login;
import com.tka.service.AdminService;
import com.tka.service.LoginService;

import jakarta.servlet.http.HttpSession;

@Controller
public class AdminPageController {

    @Autowired
    private AdminService adminService;

    @Autowired
    private LoginService loginService;

    // Check whether the logged-in user is Admin
    private boolean isAdmin(HttpSession session) {
        return session.getAttribute("loginId") != null &&
               "Admin".equalsIgnoreCase(
                   (String) session.getAttribute("loginType"));
    }

    // Check whether Login is already assigned to another Admin
    private boolean isLoginAlreadyAssigned(int loginId, int excludeAdminId) {

        for (Admin existingAdmin : adminService.getAllAdmins()) {

            if (existingAdmin.getLogin() != null &&
                existingAdmin.getLogin().getLoginId() == loginId &&
                existingAdmin.getAdminId() != excludeAdminId) {

                return true;
            }
        }

        return false;
    }

    // Save Admin
    @PostMapping("/admin/admin/save")
    public String saveAdmin(
            @ModelAttribute Admin admin,
            @RequestParam int loginId,
            HttpSession session) {

        if (!isAdmin(session)) {
            return "redirect:/login";
        }

        Login login = loginService.getLoginById(loginId);

        if (login == null ||
            !"Admin".equalsIgnoreCase(login.getLoginType()) ||
            isLoginAlreadyAssigned(loginId, -1)) {

            return "redirect:/adminDashboard?section=admins";
        }

        admin.setLogin(login);
        adminService.saveAdmin(admin);

        return "redirect:/adminDashboard?section=admins";
    }

    // Edit Admin
    @GetMapping("/admin/admin/edit/{id}")
    public String editAdmin(
            @PathVariable int id,
            Model model,
            HttpSession session) {

        if (!isAdmin(session)) {
            return "redirect:/login";
        }

        Admin admin = adminService.getAdminById(id);

        if (admin == null) {
            return "redirect:/adminDashboard?section=admins";
        }

        model.addAttribute("admin", admin);
        model.addAttribute("loginList", loginService.getAllLogins());

        return "modules/editAdmin";
    }

    // Update Admin
    @PostMapping("/admin/admin/update")
    public String updateAdmin(
            @ModelAttribute Admin admin,
            @RequestParam int loginId,
            HttpSession session) {

        if (!isAdmin(session)) {
            return "redirect:/login";
        }

        Admin existingAdmin = adminService.getAdminById(
                admin.getAdminId());

        Login login = loginService.getLoginById(loginId);

        if (existingAdmin == null ||
            login == null ||
            !"Admin".equalsIgnoreCase(login.getLoginType()) ||
            isLoginAlreadyAssigned(loginId, admin.getAdminId())) {

            return "redirect:/adminDashboard?section=admins";
        }

        admin.setLogin(login);
        adminService.updateAdmin(admin);

        return "redirect:/adminDashboard?section=admins";
    }

    // Delete Admin
    @PostMapping("/admin/admin/delete/{id}")
    public String deleteAdmin(
            @PathVariable int id,
            HttpSession session) {

        if (!isAdmin(session)) {
            return "redirect:/login";
        }

        Admin admin = adminService.getAdminById(id);

        if (admin == null) {
            return "redirect:/adminDashboard?section=admins";
        }

        // Prevent deleting the currently logged-in Admin
        int currentLoginId = (Integer) session.getAttribute("loginId");

        if (admin.getLogin() != null &&
            admin.getLogin().getLoginId() == currentLoginId) {

            return "redirect:/adminDashboard?section=admins";
        }

        adminService.deleteAdmin(id);

        return "redirect:/adminDashboard?section=admins";
    }
}
