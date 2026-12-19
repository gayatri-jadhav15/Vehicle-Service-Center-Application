package com.tka.controller;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.dto.ServiceJobCardRequest;
import com.tka.dto.ServiceJobCardResponse;
import com.tka.model.ServiceJobCard;
import com.tka.service.ServiceJobCardService;

import jakarta.servlet.http.HttpSession;;

@Controller
public class ServiceJobCardController {

	@Autowired
	private ServiceJobCardService serviceJobCardService;

	// Save Service Job Card
	@PostMapping("/saveServiceJobCard")
	@ResponseBody
	public ServiceJobCard saveServiceJobCard(@RequestBody ServiceJobCard serviceJobCard) {

		return serviceJobCardService.saveServiceJobCard(serviceJobCard);
	}

	// Get All Service Job Cards
	@GetMapping("/getAllServiceJobCards")
	@ResponseBody
	public List<ServiceJobCard> getAllServiceJobCards() {

		return serviceJobCardService.getAllServiceJobCards();
	}

	// Get Service Job Card By ID
	@GetMapping("/getServiceJobCardById/{id}")
	@ResponseBody
	public ServiceJobCard getServiceJobCardById(@PathVariable int id) {

		return serviceJobCardService.getServiceJobCardById(id);
	}

	// Update Service Job Card
	@PutMapping("/updateServiceJobCard")
	@ResponseBody
	public ServiceJobCard updateServiceJobCard(@RequestBody ServiceJobCard serviceJobCard) {

		return serviceJobCardService.updateServiceJobCard(serviceJobCard);
	}

	// Delete Service Job Card
	@DeleteMapping("/deleteServiceJobCard/{id}")
	@ResponseBody
	public String deleteServiceJobCard(@PathVariable int id) {

		serviceJobCardService.deleteServiceJobCard(id);

		return "Service Job Card deleted successfully!";
	}

	@GetMapping("/getAllServiceJobCardDetails")
	@ResponseBody
	public List<ServiceJobCardResponse> getAllServiceJobCardDetails() {

		return serviceJobCardService.getAllServiceJobCardDetails();
	}

	@PostMapping("/saveServiceJobCardDetails")
	@ResponseBody
	public ResponseEntity<String> saveServiceJobCardDetails(@RequestBody ServiceJobCardRequest request) {

		try {
			serviceJobCardService.saveServiceJobCardDetails(request);

			return ResponseEntity.ok("Service Job Card saved successfully!");

		} catch (RuntimeException e) {

			return ResponseEntity.badRequest().body(e.getMessage());
		}
	}

	// Get Service Job Cards Assigned to Logged-in Employee

	@GetMapping("/getMyServiceJobCards")
	@ResponseBody
	public ResponseEntity<?> getMyServiceJobCards(HttpSession session) {

		Integer employeeId = (Integer) session.getAttribute("employeeId");

		if (employeeId == null) {
			return ResponseEntity.status(401).body("Employee not logged in!");
		}

		List<ServiceJobCardResponse> jobCards = serviceJobCardService.getMyServiceJobCardDetails(employeeId);

		return ResponseEntity.ok(jobCards);
	}

	@PutMapping("/updateMyServiceJobCardStatus/{serviceId}")
	@ResponseBody
	public ResponseEntity<String> updateMyServiceJobCardStatus(@PathVariable int serviceId,
			@RequestBody Map<String, String> request, HttpSession session) {

		Integer employeeId = (Integer) session.getAttribute("employeeId");

		if (employeeId == null) {
			return ResponseEntity.status(401).body("Employee not logged in!");
		}

		try {

			String status = request.get("status");

			serviceJobCardService.updateEmployeeJobCardStatus(serviceId, employeeId, status);

			return ResponseEntity.ok("Service status updated successfully!");

		} catch (RuntimeException e) {

			return ResponseEntity.badRequest().body(e.getMessage());

		}
	}

}
