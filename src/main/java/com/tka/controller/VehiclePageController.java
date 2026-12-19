package com.tka.controller;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.tka.model.Customer;
import com.tka.model.Vehicle;
import com.tka.service.CustomerService;
import com.tka.service.VehicleService;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import jakarta.servlet.http.HttpSession;

@Controller
public class VehiclePageController {

    @Autowired
    private VehicleService vehicleService;

    @Autowired
    private CustomerService customerService;

    @PostMapping("/admin/vehicle/save")
    public String saveVehicle(
            @RequestParam String vehicleNumber,
            @RequestParam String vehicleType,
            @RequestParam int customerId,
            HttpSession session) {

        // Check Admin login
        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        // Find selected customer
        Customer customer =
                customerService.getCustomerById(customerId);

        if (customer == null) {
            return "redirect:/adminDashboard?section=vehicles";
        }

        // Create Vehicle object
        Vehicle vehicle = new Vehicle();

        vehicle.setVehicleNumber(vehicleNumber);
        vehicle.setVehicleType(vehicleType);
        vehicle.setCustomer(customer);

        // Save vehicle
        vehicleService.saveVehicle(vehicle);

        return "redirect:/adminDashboard?section=vehicles";
    }
    
    @GetMapping("/admin/vehicle/edit/{id}")
    public String editVehicle(
            @PathVariable int id,
            Model model,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        Vehicle vehicle = vehicleService.getVehicleById(id);

        if (vehicle == null) {
            return "redirect:/adminDashboard?section=vehicles";
        }

        model.addAttribute("vehicle", vehicle);

        model.addAttribute(
            "customerList",
            customerService.getAllCustomers()
        );

        return "modules/editVehicle";
    }
    
    @PostMapping("/admin/vehicle/update")
    public String updateVehicle(
            @RequestParam int vehicleId,
            @RequestParam String vehicleNumber,
            @RequestParam String vehicleType,
            @RequestParam int customerId,
            HttpSession session) {

        // Check Admin login
        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        // Find selected customer
        Customer customer =
                customerService.getCustomerById(customerId);

        if (customer == null) {
            return "redirect:/adminDashboard?section=vehicles";
        }

        // Create Vehicle object
        Vehicle vehicle = new Vehicle();

        vehicle.setVehicleId(vehicleId);
        vehicle.setVehicleNumber(vehicleNumber);
        vehicle.setVehicleType(vehicleType);
        vehicle.setCustomer(customer);

        // Update vehicle
        vehicleService.updateVehicle(vehicle);

        return "redirect:/adminDashboard?section=vehicles";
    }
    
    @PostMapping("/admin/vehicle/delete/{id}")
    public String deleteVehicle(
            @PathVariable int id,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        vehicleService.deleteVehicle(id);

        return "redirect:/adminDashboard?section=vehicles";
    }
}

