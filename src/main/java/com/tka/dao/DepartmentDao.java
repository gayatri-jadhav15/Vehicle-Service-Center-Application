package com.tka.dao;
import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Department;


public interface DepartmentDao extends JpaRepository<Department, Integer> {

}
