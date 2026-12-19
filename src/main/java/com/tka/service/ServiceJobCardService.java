
package com.tka.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.tka.dao.EmployeeDao;
import com.tka.dao.ServiceJobCardDao;
import com.tka.dao.VehicleDao;
import com.tka.dto.ServiceJobCardRequest;
import com.tka.dto.ServiceJobCardResponse;
import com.tka.model.Employee;
import com.tka.model.ServiceJobCard;
import com.tka.model.Vehicle;


@Service
public class ServiceJobCardService {

    @Autowired
    private ServiceJobCardDao serviceJobCardDao;

    @Autowired
    private VehicleDao vehicleDao;

    @Autowired
    private EmployeeDao employeeDao;
    
    // Get Service Job Cards By Employee ID
    public List<ServiceJobCard> getServiceJobCardsByEmployeeId(int employeeId) {
        return serviceJobCardDao.findByEmployee_EmployeeId(employeeId);
    }

    // Save Service Job Card
    public ServiceJobCard saveServiceJobCard(ServiceJobCard serviceJobCard) {
        return serviceJobCardDao.save(serviceJobCard);
    }

    // Get All Service Job Cards
    public List<ServiceJobCard> getAllServiceJobCards() {
        return serviceJobCardDao.findAll();
    }

    // Get Service Job Card By ID
    public ServiceJobCard getServiceJobCardById(int id) {
        return serviceJobCardDao.findById(id).orElse(null);
    }
    

@Transactional(readOnly = true)
public List<ServiceJobCardResponse> getMyServiceJobCardDetails(int employeeId) {

    List<ServiceJobCard> jobCards =
            serviceJobCardDao.findByEmployee_EmployeeId(employeeId);

    List<ServiceJobCardResponse> responseList = new ArrayList<>();

    for (ServiceJobCard jobCard : jobCards) {

        ServiceJobCardResponse response = new ServiceJobCardResponse();

        response.setServiceId(jobCard.getServiceId());
        response.setServiceStartDate(jobCard.getServiceStartDate());
        response.setServiceEndDate(jobCard.getServiceEndDate());
        response.setServiceType(jobCard.getServiceType());
        response.setServiceDescription(jobCard.getServiceDescription());
        response.setStatus(jobCard.getStatus());

        if (jobCard.getVehicle() != null) {

            Vehicle vehicle = jobCard.getVehicle();

            response.setVehicleId(vehicle.getVehicleId());
            response.setVehicleNumber(vehicle.getVehicleNumber());

            if (vehicle.getCustomer() != null) {

                response.setCustomerId(vehicle.getCustomer().getCustomerId());

                String customerName =
                        vehicle.getCustomer().getFirstName() + " " +
                        vehicle.getCustomer().getLastName();

                response.setCustomerName(customerName);
                response.setCustomerPhone(vehicle.getCustomer().getPhone1());
            }
        }

        responseList.add(response);
    }

    return responseList;
}


    // Update Service Job Card
    public ServiceJobCard updateServiceJobCard(ServiceJobCard serviceJobCard) {
        return serviceJobCardDao.save(serviceJobCard);
    }

    // Delete Service Job Card
    public void deleteServiceJobCard(int id) {
        serviceJobCardDao.deleteById(id);
    }

    // Get All Service Job Card Details Using DTO

public List<ServiceJobCardResponse> getAllServiceJobCardDetails() {

    List<ServiceJobCard> jobCards = serviceJobCardDao.findAll();

    List<ServiceJobCardResponse> responseList = new ArrayList<>();

    for (ServiceJobCard jobCard : jobCards) {

        ServiceJobCardResponse response = new ServiceJobCardResponse();

        response.setServiceId(jobCard.getServiceId());
        response.setServiceStartDate(jobCard.getServiceStartDate());
        response.setServiceEndDate(jobCard.getServiceEndDate());
        response.setServiceType(jobCard.getServiceType());
        response.setServiceDescription(jobCard.getServiceDescription());
        response.setStatus(jobCard.getStatus());

        if (jobCard.getVehicle() != null) {

            response.setVehicleId(jobCard.getVehicle().getVehicleId());
            response.setVehicleNumber(jobCard.getVehicle().getVehicleNumber());

            if (jobCard.getVehicle().getCustomer() != null) {

                response.setCustomerId(
                    jobCard.getVehicle().getCustomer().getCustomerId()
                );

                String customerName =
                    jobCard.getVehicle().getCustomer().getFirstName() + " " +
                    jobCard.getVehicle().getCustomer().getLastName();

                response.setCustomerName(customerName);

                response.setCustomerPhone(
                    jobCard.getVehicle().getCustomer().getPhone1()
                );
            }
        }

        if (jobCard.getEmployee() != null) {

            response.setEmployeeId(jobCard.getEmployee().getEmployeeId());

            String name =
                jobCard.getEmployee().getFirstName() + " " +
                jobCard.getEmployee().getLastName();

            response.setEmployeeName(name);
        }

        responseList.add(response);
    }

    return responseList;
}

    
    public ServiceJobCard saveServiceJobCardDetails(
            ServiceJobCardRequest request) {

        ServiceJobCard jobCard = new ServiceJobCard();

        jobCard.setServiceStartDate(request.getServiceStartDate());
        jobCard.setServiceEndDate(request.getServiceEndDate());
        jobCard.setServiceType(request.getServiceType());
        jobCard.setServiceDescription(request.getServiceDescription());

        Vehicle vehicle = vehicleDao.findById(request.getVehicleId())
                .orElseThrow(() -> new RuntimeException("Vehicle not found!"));

        Employee employee = employeeDao.findById(request.getEmployeeId())
                .orElseThrow(() -> new RuntimeException("Employee not found!"));

        jobCard.setVehicle(vehicle);
        jobCard.setEmployee(employee);

        return serviceJobCardDao.save(jobCard);
    }
    

public ServiceJobCard updateEmployeeJobCardStatus(
        int serviceId, int employeeId, String status) {

    // Check valid status
    if (!status.equals("Pending")
            && !status.equals("In Progress")
            && !status.equals("Completed")) {

        throw new RuntimeException("Invalid service status!");
    }

    // Find job card
    ServiceJobCard jobCard = serviceJobCardDao.findById(serviceId)
            .orElseThrow(() ->
                    new RuntimeException("Service Job Card not found!"));

    // Check whether this job card belongs to logged-in employee
    if (jobCard.getEmployee() == null
            || jobCard.getEmployee().getEmployeeId() != employeeId) {

        throw new RuntimeException(
                "You are not authorized to update this job card!");
    }

    // Update status
    jobCard.setStatus(status);

    return serviceJobCardDao.save(jobCard);
}

}
