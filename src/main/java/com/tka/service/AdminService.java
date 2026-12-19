package com.tka.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.AdminDao;
import com.tka.model.Admin;

@Service
public class AdminService {

    @Autowired
    private AdminDao adminDao;

    // Insert Admin
    public Admin saveAdmin(Admin admin) {
        return adminDao.save(admin);
    }

    // Get All Admins
    public List<Admin> getAllAdmins() {
        return adminDao.findAll();
    }

    // Get Admin By ID
    public Admin getAdminById(int id) {
        return adminDao.findById(id).orElse(null);
    }

    // Update Admin
    public Admin updateAdmin(Admin admin) {
        return adminDao.save(admin);
    }

    // Delete Admin
    public void deleteAdmin(int id) {
        adminDao.deleteById(id);
    }
}

