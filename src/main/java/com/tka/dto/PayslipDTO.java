
package com.tka.dto;

import java.time.LocalDate;

import lombok.Data;

@Data
public class PayslipDTO {

    // Employee Details
    private Integer employeeId;
    private String employeeName;
    private String emailId;
    private String departmentName;

    // Salary Details
    private Integer salaryId;
    private String salaryMonth;
    private LocalDate salaryCreditedDate;
    private String paymentStatus;

    // Earnings
    private Double basicSalary;
    private Double hra;
    private Double travelAllowance;
    private Double dailyAllowance;
    private Double overtime;
    private Double bonus;
    private Double grossSalary;

    // Deductions
    private Double professionalTax;
    private Double providentFund;

    // Final Salary
    private Double netSalary;
}
