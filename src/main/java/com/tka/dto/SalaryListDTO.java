
package com.tka.dto;

import lombok.Data;

@Data
public class SalaryListDTO {

    private Integer salaryId;

    private Integer employeeId;

    private String employeeName;

    private String salaryMonth;

    private Double grossSalary;

    private Double netSalary;

    private String paymentStatus;
}
