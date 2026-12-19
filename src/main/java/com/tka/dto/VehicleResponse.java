
package com.tka.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class VehicleResponse {

    private Integer vehicleId;
    private String vehicleNumber;
    private String vehicleType;
    private Integer customerId;

    // Car Details
    private String carCompanyName;
    private String carModelName;
    private String fuelType;

    // Bike Details
    private String bikeCompanyName;
    private String bikeModelName;
    private String bikeType;
}
