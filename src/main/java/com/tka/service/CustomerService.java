
package com.tka.service;

import java.util.List;
import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.tka.dao.CustomerDao;
import com.tka.dao.ServiceJobCardDao;
import com.tka.model.Customer;

@Service
public class CustomerService {

    @Autowired
    private CustomerDao customerDao;

    @Autowired
    private ServiceJobCardDao serviceJobCardDao;

    // Save Customer
    public Customer saveCustomer(Customer customer) {
        return customerDao.save(customer);
    }

    // Get all customers
    public List<Customer> getAllCustomers() {
        return customerDao.findAll();
    }

    // Get customer by ID
    public Customer getCustomerById(int id) {
        return customerDao.findById(id).orElse(null);
    }

    // Update customer
    public Customer updateCustomer(Customer customer) {
        return customerDao.save(customer);
    }

    // Delete customer
    public void deleteCustomer(int id) {
        customerDao.deleteById(id);
    }

    // Get customers assigned to logged-in employee
    @Transactional(readOnly = true)
    public List<Customer> getMyCustomers(int employeeId) {

        Map<Integer, Customer> uniqueCustomers = new LinkedHashMap<>();

        serviceJobCardDao
            .findByEmployee_EmployeeId(employeeId)
            .forEach(jobCard -> {

                if (jobCard.getVehicle() != null
                        && jobCard.getVehicle().getCustomer() != null) {

                    Customer customer =
                            jobCard.getVehicle().getCustomer();

                    uniqueCustomers.put(
                        customer.getCustomerId(),
                        customer
                    );
                }
            });

        return new ArrayList<>(uniqueCustomers.values());
    }
}
