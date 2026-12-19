package com.tka.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Admin;
import com.tka.service.AdminService;

@Controller
public class AdminController {

    @Autowired
    private AdminService adminService;

    // Insert Admin
    @PostMapping("/saveAdmin")
    @ResponseBody
    public Admin saveAdmin(@RequestBody Admin admin) {
        return adminService.saveAdmin(admin);
    }

    // Get All Admins
    @GetMapping("/getAllAdmins")
    @ResponseBody
    public List<Admin> getAllAdmins() {
        return adminService.getAllAdmins();
    }

    // Get Admin By ID
    @GetMapping("/getAdminById/{id}")
    @ResponseBody
    public Admin getAdminById(@PathVariable int id) {
        return adminService.getAdminById(id);
    }

    // Update Admin
    @PutMapping("/updateAdmin")
    @ResponseBody
    public Admin updateAdmin(@RequestBody Admin admin) {
        return adminService.updateAdmin(admin);
    }

    // Delete Admin
    @DeleteMapping("/deleteAdmin/{id}")
    @ResponseBody
    public String deleteAdmin(@PathVariable int id) {
        adminService.deleteAdmin(id);
        return "Admin deleted successfully!";
    }
}

