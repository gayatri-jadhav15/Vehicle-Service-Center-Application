package com.tka.dao;

import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Login;

public interface LoginDao extends JpaRepository<Login, Integer> {
	
	Login findByUsername(String username);
}
