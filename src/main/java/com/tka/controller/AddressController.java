package com.tka.controller;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import com.tka.model.Address;
import com.tka.service.AddressService;

@Controller
public class AddressController {

    @Autowired
    private AddressService addressService;

    // Insert Address
    @PostMapping("/saveAddress")
    @ResponseBody
    public Address saveAddress(@RequestBody Address address) {
        return addressService.saveAddress(address);
    }

    // Get All Addresses
    @GetMapping("/getAllAddresses")
    @ResponseBody
    public List<Address> getAllAddresses() {
        return addressService.getAllAddresses();
    }

    // Get Address By ID
    @GetMapping("/getAddressById/{id}")
    @ResponseBody
    public Address getAddressById(@PathVariable int id) {
        return addressService.getAddressById(id);
    }

    // Update Address
    @PutMapping("/updateAddress")
    @ResponseBody
    public Address updateAddress(@RequestBody Address address) {
        return addressService.updateAddress(address);
    }

    // Delete Address
    @DeleteMapping("/deleteAddress/{id}")
    @ResponseBody
    public String deleteAddress(@PathVariable int id) {
        addressService.deleteAddress(id);
        return "Address deleted successfully!";
    }
}

