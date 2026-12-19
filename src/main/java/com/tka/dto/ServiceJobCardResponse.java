
package com.tka.dto;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ServiceJobCardResponse {

    private Integer serviceId;

    private LocalDate serviceStartDate;
    private LocalDate serviceEndDate;

    private String serviceType;
    private String serviceDescription;
    private String status;

    private Integer vehicleId;
    private String vehicleNumber;

    private Integer customerId;
    private String customerName;
    private String customerPhone;

    private Integer employeeId;
    private String employeeName;
}
