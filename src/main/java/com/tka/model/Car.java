package com.tka.model;
import jakarta.persistence.Entity;
import jakarta.persistence.PrimaryKeyJoinColumn;

import lombok.Data;

@Entity
@Data
@PrimaryKeyJoinColumn(name = "vehicle_id")
public class Car extends Vehicle {

    private String carCompanyName;
    private String carModelName;
    private String fuelType;
}