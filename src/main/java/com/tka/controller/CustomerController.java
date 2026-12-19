
package com.tka.controller;

import java.util.List;

import jakarta.servlet.http.HttpSession;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Customer;
import com.tka.service.CustomerService;

@Controller
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    // Save Customer
    @PostMapping("/saveCustomer")
    @ResponseBody
    public Customer saveCustomer(@RequestBody Customer customer) {
        return customerService.saveCustomer(customer);
    }

    // Get All Customers
    @GetMapping("/getAllCustomers")
    @ResponseBody
    public List<Customer> getAllCustomers() {
        return customerService.getAllCustomers();
    }

    // Get Customer By ID
    @GetMapping("/getCustomerById/{id}")
    @ResponseBody
    public Customer getCustomerById(@PathVariable int id) {
        return customerService.getCustomerById(id);
    }

    // Update Customer
    @PutMapping("/updateCustomer")
    @ResponseBody
    public Customer updateCustomer(@RequestBody Customer customer) {
        return customerService.updateCustomer(customer);
    }

    // Delete Customer
    @DeleteMapping("/deleteCustomer/{id}")
    @ResponseBody
    public String deleteCustomer(@PathVariable int id) {
        customerService.deleteCustomer(id);
        return "Customer deleted successfully!";
    }

    // Get Customers Assigned to Logged-in Employee
    @GetMapping("/getMyCustomers")
    @ResponseBody
    public ResponseEntity<?> getMyCustomers(HttpSession session) {

        Integer employeeId =
                (Integer) session.getAttribute("employeeId");

        if (employeeId == null) {
            return ResponseEntity.status(401)
                    .body("Employee not logged in!");
        }

        List<Customer> customers =
                customerService.getMyCustomers(employeeId);

        return ResponseEntity.ok(customers);
    }
}
