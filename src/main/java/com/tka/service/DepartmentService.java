package com.tka.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.DepartmentDao;
import com.tka.model.Department;

@Service
public class DepartmentService {

    @Autowired
    private DepartmentDao departmentDao;

    // Insert Department
    public Department saveDepartment(Department department) {
        return departmentDao.save(department);
    }

    // Get All Departments
    public List<Department> getAllDepartments() {
        return departmentDao.findAll();
    }

    // Get Department By ID
    public Department getDepartmentById(int id) {
        return departmentDao.findById(id).orElse(null);
    }

    // Update Department
    public Department updateDepartment(Department department) {
        return departmentDao.save(department);
    }

    // Delete Department
    public void deleteDepartment(int id) {
        departmentDao.deleteById(id);
    }
}

