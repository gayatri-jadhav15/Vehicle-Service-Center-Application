package com.tka.dao;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Salary;


public interface SalaryDao extends JpaRepository<Salary, Integer> {
	boolean existsByEmployee_EmployeeId(int employeeId);
	
	boolean existsByEmployee_EmployeeIdAndSalaryMonth(
	        int employeeId, String salaryMonth);

	boolean existsByEmployee_EmployeeIdAndSalaryMonthAndSalaryIdNot(
	        int employeeId, String salaryMonth, int salaryId);
	
	List<Salary> findByEmployee_EmployeeId(int employeeId);
}
