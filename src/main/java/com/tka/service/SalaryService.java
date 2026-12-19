package com.tka.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.EmployeeDao;
import com.tka.dao.SalaryDao;
import com.tka.dto.PayslipDTO;
import com.tka.dto.SalaryListDTO;
import com.tka.model.Employee;
import com.tka.model.Salary;

@Service
public class SalaryService {

	@Autowired
	private SalaryDao salaryDao;

	@Autowired
	private EmployeeDao employeeDao;

	// Insert Salary
	// Insert Salary
	public Salary saveSalary(Salary salary) {

	    // Check Employee
	    if (salary.getEmployee() == null) {
	        throw new RuntimeException("Please select an employee!");
	    }

	    // Get Employee ID
	    int employeeId = salary.getEmployee().getEmployeeId();

	    // Fetch Employee from database
	    Employee employee = employeeDao.findById(employeeId)
	            .orElseThrow(() ->
	                    new RuntimeException("Employee not found!"));

	    // Set Employee object
	    salary.setEmployee(employee);

	    // Check duplicate salary
	    boolean exists = salaryDao
	            .existsByEmployee_EmployeeIdAndSalaryMonth(
	                    employeeId, salary.getSalaryMonth());

	    if (exists) {
	        throw new RuntimeException(
	                "Salary already exists for this employee and month!");
	    }

	    // Calculate Gross Salary
	    double gross = salary.getBasicSalary()
	            + salary.getHra()
	            + salary.getTravelAllowance()
	            + salary.getDailyAllowance()
	            + salary.getOvertime()
	            + salary.getBonus();

	    salary.setGrossSalary(gross);

	    // Calculate Net Salary
	    double net = gross
	            - salary.getProfessionalTax()
	            - salary.getProvidentFund();

	    salary.setNetSalary(net);

	    return salaryDao.save(salary);
	}
	// Get All Salaries with Employee Details
	public List<SalaryListDTO> getAllSalaries() {

		List<Salary> salaries = salaryDao.findAll();

		List<SalaryListDTO> salaryList = new ArrayList<>();

		for (Salary salary : salaries) {

			SalaryListDTO dto = new SalaryListDTO();

			dto.setSalaryId(salary.getSalaryId());

			Employee employee = salary.getEmployee();

			if (employee != null) {

				dto.setEmployeeId(employee.getEmployeeId());

				String employeeName = employee.getFirstName() + " "
						+ (employee.getMiddleName() != null ? employee.getMiddleName() + " " : "")
						+ employee.getLastName();

				dto.setEmployeeName(employeeName);
			}

			dto.setSalaryMonth(salary.getSalaryMonth());
			dto.setGrossSalary(salary.getGrossSalary());
			dto.setNetSalary(salary.getNetSalary());
			dto.setPaymentStatus(salary.getPaymentStatus());

			salaryList.add(dto);
		}

		return salaryList;
	}

	// Get Salary By ID
	public Salary getSalaryById(int id) {
		return salaryDao.findById(id).orElse(null);
	}

	public Salary updateSalary(Salary salary) {

		// Fetch existing salary
		Salary existingSalary = salaryDao.findById(salary.getSalaryId())
				.orElseThrow(() -> new RuntimeException("Salary not found!"));

		// Preserve existing employee if not supplied
		if (salary.getEmployee() == null) {
			salary.setEmployee(existingSalary.getEmployee());
		}

		int employeeId = salary.getEmployee().getEmployeeId();
		int salaryId = salary.getSalaryId();

		// Check duplicate salary month
		boolean exists = salaryDao.existsByEmployee_EmployeeIdAndSalaryMonthAndSalaryIdNot(employeeId,
				salary.getSalaryMonth(), salaryId);

		if (exists) {
			throw new RuntimeException("Salary already exists for this employee and month!");
		}

		// Calculate Gross Salary
		double gross = salary.getBasicSalary() + salary.getHra() + salary.getTravelAllowance()
				+ salary.getDailyAllowance() + salary.getOvertime() + salary.getBonus();

		salary.setGrossSalary(gross);

		// Calculate Net Salary
		double net = gross - salary.getProfessionalTax() - salary.getProvidentFund();

		salary.setNetSalary(net);

		return salaryDao.save(salary);
	}

	public List<Salary> getSalaryByEmployee(int employeeId) {
		return salaryDao.findByEmployee_EmployeeId(employeeId);
	}

	public Salary updatePaymentStatus(int salaryId, String status) {

		Salary salary = salaryDao.findById(salaryId).orElseThrow(() -> new RuntimeException("Salary not found!"));

		if (!status.equalsIgnoreCase("PAID") && !status.equalsIgnoreCase("PENDING")) {

			throw new RuntimeException("Invalid status! Use PAID or PENDING.");
		}

		salary.setPaymentStatus(status.toUpperCase());

		return salaryDao.save(salary);
	}

	// Delete Salary
	public void deleteSalary(int id) {

		Salary salary = salaryDao.findById(id).orElseThrow(() -> new RuntimeException("Salary not found!"));

		if ("PAID".equalsIgnoreCase(salary.getPaymentStatus())) {
			throw new RuntimeException("Paid salary cannot be deleted!");
		}

		salaryDao.deleteById(id);
	}

	public PayslipDTO generatePayslip(int salaryId) {

		Salary salary = salaryDao.findById(salaryId).orElseThrow(() -> new RuntimeException("Salary not found!"));

		Employee employee = salary.getEmployee();

		PayslipDTO payslip = new PayslipDTO();

		// Employee Details
		payslip.setEmployeeId(employee.getEmployeeId());

		String employeeName = employee.getFirstName() + " "
				+ (employee.getMiddleName() != null ? employee.getMiddleName() + " " : "") + employee.getLastName();

		payslip.setEmployeeName(employeeName);
		payslip.setEmailId(employee.getEmailId());

		if (employee.getDepartment() != null) {
			payslip.setDepartmentName(employee.getDepartment().getDepartmentName());
		}

		// Salary Details
		payslip.setSalaryId(salary.getSalaryId());
		payslip.setSalaryMonth(salary.getSalaryMonth());
		payslip.setSalaryCreditedDate(salary.getSalaryCreditedDate());
		payslip.setPaymentStatus(salary.getPaymentStatus());

		// Earnings
		payslip.setBasicSalary(salary.getBasicSalary());
		payslip.setHra(salary.getHra());
		payslip.setTravelAllowance(salary.getTravelAllowance());
		payslip.setDailyAllowance(salary.getDailyAllowance());
		payslip.setOvertime(salary.getOvertime());
		payslip.setBonus(salary.getBonus());
		payslip.setGrossSalary(salary.getGrossSalary());

		// Deductions
		payslip.setProfessionalTax(salary.getProfessionalTax());
		payslip.setProvidentFund(salary.getProvidentFund());

		// Net Salary
		payslip.setNetSalary(salary.getNetSalary());

		return payslip;
	}
}
