
package com.tka.dto;

import java.time.LocalDate;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class EmployeeRequest {

    private String firstName;
    private String middleName;
    private String lastName;

    private String phone1;
    private String phone2;

    private String emailId;

    private LocalDate dateOfBirth;

    private String gender;

    private String profileImage;

    private Integer departmentId;

    private String username;
    private String password;
}

