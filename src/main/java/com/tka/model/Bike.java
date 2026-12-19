package com.tka.model;
import jakarta.persistence.Entity;
import jakarta.persistence.PrimaryKeyJoinColumn;

import lombok.Data;

@Entity
@Data
@PrimaryKeyJoinColumn(name = "vehicle_id")
public class Bike extends Vehicle {

    private String bikeCompanyName;
    private String bikeModelName;
    private String bikeType;
}
