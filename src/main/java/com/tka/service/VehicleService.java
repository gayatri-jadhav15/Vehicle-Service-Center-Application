package com.tka.service;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.VehicleDao;
import com.tka.model.Vehicle;
import com.tka.dao.CustomerDao;
import com.tka.dao.ServiceJobCardDao;
import com.tka.dto.VehicleRequest;
import com.tka.dto.VehicleResponse;
import com.tka.model.Customer;
import com.tka.model.Car;
import com.tka.model.Bike;
import org.springframework.transaction.annotation.Transactional;

@Service
public class VehicleService {

	@Autowired
	private VehicleDao vehicleDao;

	@Autowired
	private CustomerDao customerDao;

	@Autowired
	private ServiceJobCardDao serviceJobCardDao;

	// Save Vehicle
	public Vehicle saveVehicle(Vehicle vehicle) {
		return vehicleDao.save(vehicle);
	}

	// Get All Vehicles
	// Get All Vehicles

	public List<VehicleResponse> getAllVehicles() {

		List<Vehicle> vehicles = vehicleDao.findAll();

		List<VehicleResponse> responseList = new ArrayList<>();

		for (Vehicle vehicle : vehicles) {

			VehicleResponse response = new VehicleResponse();

			// Common Details
			response.setVehicleId(vehicle.getVehicleId());
			response.setVehicleNumber(vehicle.getVehicleNumber());
			response.setVehicleType(vehicle.getVehicleType());

			if (vehicle.getCustomer() != null) {
				response.setCustomerId(vehicle.getCustomer().getCustomerId());
			}

			// Car Details
			if (vehicle instanceof Car) {

				Car car = (Car) vehicle;

				response.setCarCompanyName(car.getCarCompanyName());
				response.setCarModelName(car.getCarModelName());
				response.setFuelType(car.getFuelType());
			}

			// Bike Details
			else if (vehicle instanceof Bike) {

				Bike bike = (Bike) vehicle;

				response.setBikeCompanyName(bike.getBikeCompanyName());
				response.setBikeModelName(bike.getBikeModelName());
				response.setBikeType(bike.getBikeType());
			}

			responseList.add(response);
		}

		return responseList;
	}

	// Get Vehicle By ID
	public Vehicle getVehicleById(int id) {
		return vehicleDao.findById(id).orElse(null);
	}

	// Update Vehicle
	public Vehicle updateVehicle(Vehicle vehicle) {

		Vehicle existingVehicle = vehicleDao.findById(vehicle.getVehicleId()).orElse(null);

		if (existingVehicle != null) {

			existingVehicle.setVehicleNumber(vehicle.getVehicleNumber());

			existingVehicle.setVehicleType(vehicle.getVehicleType());

			existingVehicle.setCustomer(vehicle.getCustomer());

			return vehicleDao.save(existingVehicle);
		}

		return null;
	}

	// Delete Vehicle
	@Transactional
	public void deleteVehicle(int id) {

		Vehicle vehicle = vehicleDao.findById(id).orElseThrow(() -> new RuntimeException("Vehicle not found!"));

		if (vehicle.getServiceJobCards() != null && !vehicle.getServiceJobCards().isEmpty()) {

			throw new RuntimeException("Cannot delete vehicle! Service Job Cards are linked with this vehicle.");
		}

		vehicleDao.delete(vehicle);
	}

	@Transactional
	public Vehicle createVehicle(VehicleRequest request) {

		// Find selected customer
		Customer customer = customerDao.findById(request.getCustomerId())
				.orElseThrow(() -> new RuntimeException("Customer not found!"));

		Vehicle vehicle;

		// Create Car
		if (request.getVehicleType().equalsIgnoreCase("Car")) {

			Car car = new Car();

			car.setCarCompanyName(request.getCarCompanyName());
			car.setCarModelName(request.getCarModelName());
			car.setFuelType(request.getFuelType());

			vehicle = car;
		}

		// Create Bike
		else if (request.getVehicleType().equalsIgnoreCase("Bike")) {

			Bike bike = new Bike();

			bike.setBikeCompanyName(request.getBikeCompanyName());
			bike.setBikeModelName(request.getBikeModelName());
			bike.setBikeType(request.getBikeType());

			vehicle = bike;
		}

		else {
			throw new RuntimeException("Invalid vehicle type!");
		}

		// Set common details
		vehicle.setVehicleNumber(request.getVehicleNumber());
		vehicle.setVehicleType(request.getVehicleType());
		vehicle.setCustomer(customer);

		return vehicleDao.save(vehicle);
	}

	// Get Vehicles Assigned to Logged-in Employee
	@Transactional(readOnly = true)
	public List<VehicleResponse> getMyVehicles(int employeeId) {

		List<Vehicle> vehicles = new ArrayList<>();

		Map<Integer, Vehicle> uniqueVehicles = new LinkedHashMap<>();

		serviceJobCardDao.findByEmployee_EmployeeId(employeeId).forEach(jobCard -> {

			if (jobCard.getVehicle() != null) {
				Vehicle vehicle = jobCard.getVehicle();

				uniqueVehicles.put(vehicle.getVehicleId(), vehicle);
			}
		});

		vehicles.addAll(uniqueVehicles.values());

		List<VehicleResponse> responseList = new ArrayList<>();

		for (Vehicle vehicle : vehicles) {

			VehicleResponse response = new VehicleResponse();

			response.setVehicleId(vehicle.getVehicleId());
			response.setVehicleNumber(vehicle.getVehicleNumber());
			response.setVehicleType(vehicle.getVehicleType());

			if (vehicle.getCustomer() != null) {
				response.setCustomerId(vehicle.getCustomer().getCustomerId());
			}

			if (vehicle instanceof Car) {

				Car car = (Car) vehicle;

				response.setCarCompanyName(car.getCarCompanyName());
				response.setCarModelName(car.getCarModelName());
				response.setFuelType(car.getFuelType());

			} else if (vehicle instanceof Bike) {

				Bike bike = (Bike) vehicle;

				response.setBikeCompanyName(bike.getBikeCompanyName());
				response.setBikeModelName(bike.getBikeModelName());
				response.setBikeType(bike.getBikeType());
			}

			responseList.add(response);
		}

		return responseList;
	}
}
