package com.tka.dao;
import org.springframework.data.jpa.repository.JpaRepository;
import com.tka.model.Admin;


public interface AdminDao extends JpaRepository<Admin, Integer> {

}