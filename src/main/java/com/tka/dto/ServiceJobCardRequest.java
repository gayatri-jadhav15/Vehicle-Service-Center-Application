package com.tka.dto;

import java.time.LocalDate;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ServiceJobCardRequest {

    private LocalDate serviceStartDate;
    private LocalDate serviceEndDate;
    private String serviceType;
    private String serviceDescription;
    private Integer vehicleId;
    private Integer employeeId;
}