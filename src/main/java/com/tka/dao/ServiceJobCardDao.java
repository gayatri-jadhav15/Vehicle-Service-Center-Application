package com.tka.dao;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.ServiceJobCard;


public interface ServiceJobCardDao extends JpaRepository<ServiceJobCard, Integer> {

	List<ServiceJobCard> findByEmployee_EmployeeId(int employeeId);
}
