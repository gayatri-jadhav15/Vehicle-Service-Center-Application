package com.tka.dao;
import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Vehicle;

public interface VehicleDao extends JpaRepository<Vehicle, Integer> {

}