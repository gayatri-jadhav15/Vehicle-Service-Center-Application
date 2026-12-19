package com.tka.model;
import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.Data;
import lombok.EqualsAndHashCode;
import lombok.ToString;

@Entity
@Data
public class Salary {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer salaryId;

    private Double basicSalary;
    private Double hra;
    private Double travelAllowance;
    private Double dailyAllowance;
    private Double overtime;
    private Double bonus;

    private Double grossSalary;

    private Double professionalTax;
    private Double providentFund;

    private Double netSalary;

    private LocalDate salaryCreditedDate;
    
    private String salaryMonth;

    private String paymentStatus = "PENDING";
    
    @ManyToOne
    @JoinColumn(name = "employee_id")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Employee employee;
}
