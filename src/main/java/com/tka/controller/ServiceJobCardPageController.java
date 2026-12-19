
package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.tka.model.Employee;
import com.tka.model.ServiceJobCard;
import com.tka.model.Vehicle;
import com.tka.service.CustomerService;
import com.tka.service.EmployeeService;
import com.tka.service.ServiceJobCardService;
import com.tka.service.VehicleService;

import jakarta.servlet.http.HttpSession;

@Controller
public class ServiceJobCardPageController {

    @Autowired
    private ServiceJobCardService serviceJobCardService;

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private CustomerService customerService;

    // NEW: EmployeeService
    @Autowired
    private EmployeeService employeeService;


    // Save Service Job Card
    @PostMapping("/admin/serviceJobCard/save")
    public String saveServiceJobCard(

            @RequestParam String serviceStartDate,
            @RequestParam(required = false) String serviceEndDate,
            @RequestParam String serviceType,
            @RequestParam String serviceDescription,
            @RequestParam int vehicleId,

            // NEW: Receive selected employee ID
            @RequestParam int employeeId,

            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        Vehicle vehicle = vehicleService.getVehicleById(vehicleId);

        Employee employee =
                employeeService.getEmployeeById(employeeId);

        if (vehicle == null || employee == null) {
            return "redirect:/adminDashboard?section=serviceJobCards";
        }

        ServiceJobCard jobCard = new ServiceJobCard();

        jobCard.setServiceStartDate(
            java.time.LocalDate.parse(serviceStartDate)
        );

        if (serviceEndDate != null && !serviceEndDate.isBlank()) {
            jobCard.setServiceEndDate(
                java.time.LocalDate.parse(serviceEndDate)
            );
        }

        jobCard.setServiceType(serviceType);
        jobCard.setServiceDescription(serviceDescription);
        jobCard.setVehicle(vehicle);

        // NEW: Assign employee to service job card
        jobCard.setEmployee(employee);

        serviceJobCardService.saveServiceJobCard(jobCard);

        return "redirect:/adminDashboard?section=serviceJobCards";
    }


    // Edit Service Job Card
    @GetMapping("/admin/serviceJobCard/edit/{id}")
    public String editServiceJobCard(
            @PathVariable int id,
            HttpSession session,
            Model model) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        ServiceJobCard jobCard =
                serviceJobCardService.getServiceJobCardById(id);

        if (jobCard == null) {
            return "redirect:/adminDashboard?section=serviceJobCards";
        }

        model.addAttribute("jobCard", jobCard);

        model.addAttribute(
            "vehicles",
            vehicleService.getAllVehicles()
        );

        model.addAttribute(
            "customerList",
            customerService.getAllCustomers()
        );

        // NEW: Send employees to Edit JSP
        model.addAttribute(
            "employeeList",
            employeeService.getAllEmployees()
        );

        return "modules/editServiceJobCard";
    }


    // Update Service Job Card
    @PostMapping("/admin/serviceJobCard/update")
    public String updateServiceJobCard(

            @RequestParam int serviceId,
            @RequestParam String serviceStartDate,
            @RequestParam(required = false) String serviceEndDate,
            @RequestParam String serviceType,
            @RequestParam String serviceDescription,
            @RequestParam int vehicleId,

            // NEW: Receive updated employee ID
            @RequestParam int employeeId,

            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        ServiceJobCard jobCard =
                serviceJobCardService.getServiceJobCardById(serviceId);

        if (jobCard == null) {
            return "redirect:/adminDashboard?section=serviceJobCards";
        }

        Vehicle vehicle = vehicleService.getVehicleById(vehicleId);

        Employee employee =
                employeeService.getEmployeeById(employeeId);

        if (vehicle == null || employee == null) {
            return "redirect:/adminDashboard?section=serviceJobCards";
        }

        jobCard.setServiceStartDate(
            java.time.LocalDate.parse(serviceStartDate)
        );

        if (serviceEndDate != null && !serviceEndDate.isBlank()) {
            jobCard.setServiceEndDate(
                java.time.LocalDate.parse(serviceEndDate)
            );
        } else {
            jobCard.setServiceEndDate(null);
        }

        jobCard.setServiceType(serviceType);
        jobCard.setServiceDescription(serviceDescription);
        jobCard.setVehicle(vehicle);

        // NEW: Update assigned employee
        jobCard.setEmployee(employee);

        serviceJobCardService.updateServiceJobCard(jobCard);

        return "redirect:/adminDashboard?section=serviceJobCards";
    }


    // Delete Service Job Card
    @PostMapping("/admin/serviceJobCard/delete/{id}")
    public String deleteServiceJobCard(
            @PathVariable int id,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        serviceJobCardService.deleteServiceJobCard(id);

        return "redirect:/adminDashboard?section=serviceJobCards";
    }

    

 // Employee: View Assigned Service Job Cards
 @GetMapping("/employee/serviceJobCards")
 public String getEmployeeServiceJobCards(
         HttpSession session,
         Model model) {

     // Check Employee Login
     if (session.getAttribute("loginId") == null ||
         !"Employee".equalsIgnoreCase(
             (String) session.getAttribute("loginType")) ||
         session.getAttribute("employeeId") == null) {

         return "redirect:/login";
     }

     // Get logged-in Employee ID
     int employeeId = (int) session.getAttribute("employeeId");

     // Fetch only assigned Service Job Cards
     model.addAttribute(
         "serviceJobCards",
         serviceJobCardService.getServiceJobCardsByEmployeeId(employeeId)
     );

     return "modules/employeeServiceJobCard";
 }
 
 
//Employee: View Assigned Vehicle Details
@GetMapping("/employee/vehicleDetails")
public String getEmployeeVehicleDetails(
      HttpSession session,
      Model model) {

  if (session.getAttribute("loginId") == null ||
      !"Employee".equalsIgnoreCase(
          (String) session.getAttribute("loginType")) ||
      session.getAttribute("employeeId") == null) {

      return "redirect:/login";
  }

  int employeeId = (int) session.getAttribute("employeeId");

  model.addAttribute(
      "serviceJobCards",
      serviceJobCardService.getServiceJobCardsByEmployeeId(employeeId)
  );

  return "modules/employeeVehicleDetails";
}


@GetMapping("/employee/customerDetails")
public String getEmployeeCustomerDetails(HttpSession session, Model model) {

    if (session.getAttribute("loginId") == null ||
        !"Employee".equalsIgnoreCase((String) session.getAttribute("loginType")) ||
        session.getAttribute("employeeId") == null) {

        return "redirect:/login";
    }

    int employeeId = (int) session.getAttribute("employeeId");

    model.addAttribute("serviceJobCards",
        serviceJobCardService.getServiceJobCardsByEmployeeId(employeeId));

    return "modules/employeeCustomerDetails";
}


}
