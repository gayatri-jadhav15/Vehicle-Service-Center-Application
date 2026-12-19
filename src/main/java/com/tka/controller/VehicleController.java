package com.tka.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.dto.VehicleRequest;
import com.tka.dto.VehicleResponse;
import com.tka.model.Vehicle;
import com.tka.service.VehicleService;

import jakarta.servlet.http.HttpSession;

@Controller
public class VehicleController {

    @Autowired
    private VehicleService vehicleService;

    // Save Vehicle
    @PostMapping("/saveVehicle")
    @ResponseBody
    public Vehicle saveVehicle(@RequestBody Vehicle vehicle) {
        return vehicleService.saveVehicle(vehicle);
    }

    // Get All Vehicles
    @GetMapping("/getAllVehicles")
    @ResponseBody
    public List<VehicleResponse> getAllVehicles() {
        return vehicleService.getAllVehicles();
    }

    // Get Vehicle By ID
    @GetMapping("/getVehicleById/{id}")
    @ResponseBody
    public Vehicle getVehicleById(@PathVariable int id) {
        return vehicleService.getVehicleById(id);
    }

    // Update Vehicle
    @PutMapping("/updateVehicle")
    @ResponseBody
    public Vehicle updateVehicle(@RequestBody Vehicle vehicle) {
        return vehicleService.updateVehicle(vehicle);
    }

    // Delete Vehicle
    @DeleteMapping("/deleteVehicle/{id}")
    @ResponseBody
    public ResponseEntity<String> deleteVehicle(@PathVariable int id) {

        try {
            vehicleService.deleteVehicle(id);
            return ResponseEntity.ok("Vehicle deleted successfully!");

        } catch (RuntimeException e) {
            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }
    
    @PostMapping("/createVehicle")
    @ResponseBody
    public Vehicle createVehicle(@RequestBody VehicleRequest request) {
        return vehicleService.createVehicle(request);
    }
    
    

@GetMapping("/getMyVehicles")
@ResponseBody
public ResponseEntity<?> getMyVehicles(HttpSession session) {

    Integer employeeId = (Integer) session.getAttribute("employeeId");

    if (employeeId == null) {
        return ResponseEntity.status(401)
                .body("Employee not logged in!");
    }

    List<VehicleResponse> vehicles =
            vehicleService.getMyVehicles(employeeId);

    return ResponseEntity.ok(vehicles);
}

}
