package com.tka.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.tka.model.*;

public interface EmployeeDao extends JpaRepository<Employee, Integer> {

	// Find Employee using Login ID
    Employee findByLogin_LoginId(int loginId);
}
