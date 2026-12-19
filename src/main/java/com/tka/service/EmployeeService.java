package com.tka.service;
import java.util.List;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import org.springframework.web.multipart.MultipartFile;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.AddressDao;
import com.tka.dao.EmployeeDao;
import com.tka.dao.SalaryDao;
import com.tka.dao.ServiceJobCardDao;
import com.tka.model.Employee;
import org.springframework.transaction.annotation.Transactional;

import com.tka.dao.DepartmentDao;
import com.tka.dao.LoginDao;
import com.tka.dto.EmployeeRequest;
import com.tka.model.Department;
import com.tka.model.Login;
import org.springframework.transaction.annotation.Transactional;

import com.tka.dao.DepartmentDao;
import com.tka.dao.LoginDao;
import com.tka.dto.EmployeeRequest;
import com.tka.model.Department;
import com.tka.model.Login;@Service
public class EmployeeService {
	
	@Autowired
	private DepartmentDao departmentDao;

	@Autowired
	private LoginDao loginDao;

    @Autowired
    private EmployeeDao employeeDao;
    
    @Autowired
    private ServiceJobCardDao serviceJobCardDao;

    @Autowired
    private SalaryDao salaryDao;

    @Autowired
    private AddressDao addressDao;
    
    //get employee by login id
    public Employee getEmployeeByLoginId(int loginId) {
    return employeeDao.findByLogin_LoginId(loginId);
    }

    // Save Employee
    public Employee saveEmployee(Employee employee) {
        return employeeDao.save(employee);
    }

    // Get All Employees
    public List<Employee> getAllEmployees() {
        return employeeDao.findAll();
    }

    // Get Employee By ID
    public Employee getEmployeeById(int id) {
        return employeeDao.findById(id).orElse(null);
    }

    // Update Employee
    public Employee updateEmployee(Employee employee) {
        return employeeDao.save(employee);
    }

    // Delete Employee
    public void deleteEmployee(int id) {
        employeeDao.deleteById(id);
    }
    
 // Check whether employee has assigned service job cards
    public boolean hasAssignedServiceJobCards(int employeeId) {
        return !serviceJobCardDao
                .findByEmployee_EmployeeId(employeeId)
                .isEmpty();
    }
    
 // Check whether employee has dependent records
    public String checkEmployeeDependencies(int employeeId) {

        if (!serviceJobCardDao
                .findByEmployee_EmployeeId(employeeId).isEmpty()) {
            return "Cannot delete employee. Service Job Cards are assigned.";
        }

        if (salaryDao.existsByEmployee_EmployeeId(employeeId)) {
            return "Cannot delete employee. Salary records exist.";
        }

        if (addressDao.existsByEmployee_EmployeeId(employeeId)) {
            return "Cannot delete employee. Address records exist.";
        }

        return null;
    }
    
 // Upload or update employee profile photo
    public Employee uploadProfileImage(int employeeId, MultipartFile file)
            throws IOException {

        Employee employee = employeeDao.findById(employeeId).orElse(null);

        if (employee == null) {
            throw new RuntimeException("Employee not found!");
        }

        if (file == null || file.isEmpty()) {
            throw new RuntimeException("Please select an image!");
        }

        // Validate image type
        String contentType = file.getContentType();

        String extension;

        if ("image/jpeg".equals(contentType)) {
            extension = ".jpg";
        } else if ("image/png".equals(contentType)) {
            extension = ".png";
        } else if ("image/webp".equals(contentType)) {
            extension = ".webp";
        } else {
            throw new RuntimeException("Only JPG, PNG and WEBP images are allowed!");
        }

        // Create upload directory
        Path uploadPath = Paths.get(
                System.getProperty("user.dir"),
                "uploads",
                "employees"
        );

        Files.createDirectories(uploadPath);

        // Generate employee-specific image name
        String fileName = "employee_" + employeeId + extension;

        Path filePath = uploadPath.resolve(fileName);

        // Save image
        file.transferTo(filePath.toFile());

        // Save image path in database
        employee.setProfileImage("uploads/employees/" + fileName);

        return employeeDao.save(employee);
    }
    
    @Transactional
    public Employee createEmployee(EmployeeRequest request) {

        // 1. Check username
        if (loginDao.findByUsername(request.getUsername()) != null) {
            throw new RuntimeException("Username already exists!");
        }

        // 2. Find Department
        Department department = departmentDao
                .findById(request.getDepartmentId())
                .orElseThrow(() -> new RuntimeException("Department not found!"));

        // 3. Create Login
        Login login = new Login();
        login.setUsername(request.getUsername());
        login.setPassword(request.getPassword());
        login.setLoginType("Employee");

        // 4. Save Login
        login = loginDao.save(login);

        // 5. Create Employee
        Employee employee = new Employee();

        employee.setFirstName(request.getFirstName());
        employee.setMiddleName(request.getMiddleName());
        employee.setLastName(request.getLastName());

        employee.setPhone1(request.getPhone1());
        employee.setPhone2(request.getPhone2());

        employee.setEmailId(request.getEmailId());
        employee.setDateOfBirth(request.getDateOfBirth());

        employee.setGender(request.getGender());
        employee.setProfileImage(request.getProfileImage());

        employee.setDepartment(department);
        employee.setLogin(login);

        // 6. Save Employee
        return employeeDao.save(employee);
    }
    
    public Employee updateMyProfile(int employeeId, Employee updatedEmployee) {

        Employee employee = employeeDao.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found!"));

        employee.setFirstName(updatedEmployee.getFirstName());
        employee.setMiddleName(updatedEmployee.getMiddleName());
        employee.setLastName(updatedEmployee.getLastName());

        employee.setPhone1(updatedEmployee.getPhone1());
        employee.setPhone2(updatedEmployee.getPhone2());

        employee.setEmailId(updatedEmployee.getEmailId());
        employee.setDateOfBirth(updatedEmployee.getDateOfBirth());
        employee.setGender(updatedEmployee.getGender());

        return employeeDao.save(employee);
    }
}
