package com.tka.dao;
import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Address;


public interface AddressDao extends JpaRepository<Address, Integer> {
	boolean existsByEmployee_EmployeeId(int employeeId);
}
