package com.tka.model;

import java.time.LocalDate;
import java.util.List;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.OneToOne;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import lombok.EqualsAndHashCode;
import lombok.Getter;
import lombok.Setter;
import lombok.ToString;

@Getter
@Setter
@Entity
public class Employee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int employeeId;

    private String firstName;
    private String middleName;
    private String lastName;

    @Column(unique = true)
    private String phone1;
    private String phone2;

    @Column(unique = true)
    private String emailId;

    private LocalDate dateOfBirth;

    private String gender;
    
    private String profileImage;

    @OneToOne   //one employee have one login
    @JoinColumn(name = "login_id", unique = true)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Login login;

    @ManyToOne     //many employee in one department
    @JoinColumn(name="department_id")
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private Department department;
    
    
    @OneToMany(mappedBy = "employee")  //one employee have many salary...(salary in june,july,dec)
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<Salary> salaries;
    
    
    @OneToMany(mappedBy = "employee") //one employee can have many address
    @JsonIgnore
    @ToString.Exclude
    @EqualsAndHashCode.Exclude
    private List<Address> addresses;
    
}
