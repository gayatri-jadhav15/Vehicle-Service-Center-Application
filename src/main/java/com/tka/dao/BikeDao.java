package com.tka.dao;
import org.springframework.data.jpa.repository.JpaRepository;

import com.tka.model.Bike;


public interface BikeDao extends JpaRepository<Bike, Integer> {

}
