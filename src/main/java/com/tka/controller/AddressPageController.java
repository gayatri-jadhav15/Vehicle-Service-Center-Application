
package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;

import com.tka.model.Address;
import com.tka.service.AddressService;
import com.tka.service.AdminService;
import com.tka.service.EmployeeService;

import jakarta.servlet.http.HttpSession;

@Controller
public class AddressPageController {

    @Autowired
    private AddressService addressService;

    @Autowired
    private EmployeeService employeeService;

    @Autowired
    private AdminService adminService;


    // Display Address Management Page
    @GetMapping("/admin/addresses")
    public String showAddresses(Model model, HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        model.addAttribute("addresses", addressService.getAllAddresses());
        model.addAttribute("employeeList", employeeService.getAllEmployees());
        model.addAttribute("adminList", adminService.getAllAdmins());
        model.addAttribute("addressType", "employee");

        return "modules/address";
    }


    // Save Employee Address
    @PostMapping("/admin/address/save")
    public String saveAddress(
            Address address,
            @RequestParam int employeeId,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        address.setEmployee(employeeService.getEmployeeById(employeeId));
        address.setAdmin(null);

        addressService.saveAddress(address);

        return "redirect:/adminDashboard?section=addresses&addressType=employee";
    }


    // Edit Employee Address
    @GetMapping("/admin/address/edit/{id}")
    public String editAddress(
            @PathVariable int id,
            Model model,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        model.addAttribute("address", addressService.getAddressById(id));
        model.addAttribute("employeeList", employeeService.getAllEmployees());

        return "modules/editAddress";
    }


    // Update Employee Address
    @PostMapping("/admin/address/update")
    public String updateAddress(
            Address address,
            @RequestParam int employeeId,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        Address existingAddress =
                addressService.getAddressById(address.getAddressId());

        if (existingAddress == null) {
            return "redirect:/adminDashboard?section=addresses&addressType=employee";
        }

        existingAddress.setAddressDetails(address.getAddressDetails());
        existingAddress.setCityTown(address.getCityTown());
        existingAddress.setTaluka(address.getTaluka());
        existingAddress.setState(address.getState());
        existingAddress.setCountry(address.getCountry());
        existingAddress.setPincode(address.getPincode());

        existingAddress.setEmployee(employeeService.getEmployeeById(employeeId));
        existingAddress.setAdmin(null);

        addressService.updateAddress(existingAddress);

        return "redirect:/adminDashboard?section=addresses&addressType=employee";
    }


    // Save Admin Address
    @PostMapping("/admin/address/saveAdmin")
    public String saveAdminAddress(
            Address address,
            @RequestParam int adminId,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        address.setAdmin(adminService.getAdminById(adminId));
        address.setEmployee(null);

        addressService.saveAddress(address);

        return "redirect:/adminDashboard?section=addresses&addressType=admin";
    }


    // Edit Admin Address
    @GetMapping("/admin/address/editAdmin/{id}")
    public String editAdminAddress(
            @PathVariable int id,
            Model model,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        Address address = addressService.getAddressById(id);

        model.addAttribute("address", address);
        model.addAttribute("adminList", adminService.getAllAdmins());

        return "modules/editAdminAddress";
    }


    // Update Admin Address
    @PostMapping("/admin/address/updateAdmin")
    public String updateAdminAddress(
            Address address,
            @RequestParam int adminId,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        Address existingAddress =
                addressService.getAddressById(address.getAddressId());

        if (existingAddress == null) {
            return "redirect:/adminDashboard?section=addresses&addressType=admin";
        }

        existingAddress.setAddressDetails(address.getAddressDetails());
        existingAddress.setCityTown(address.getCityTown());
        existingAddress.setTaluka(address.getTaluka());
        existingAddress.setState(address.getState());
        existingAddress.setCountry(address.getCountry());
        existingAddress.setPincode(address.getPincode());

        existingAddress.setAdmin(adminService.getAdminById(adminId));
        existingAddress.setEmployee(null);

        addressService.updateAddress(existingAddress);

        return "redirect:/adminDashboard?section=addresses&addressType=admin";
    }


    // Delete Address
    @GetMapping("/admin/address/delete/{id}")
    public String deleteAddress(
            @PathVariable int id,
            HttpSession session) {

        if (session == null ||
            !"Admin".equals(session.getAttribute("loginType"))) {
            return "redirect:/login";
        }

        Address address = addressService.getAddressById(id);

        if (address == null) {
            return "redirect:/adminDashboard?section=addresses";
        }

        // Remember which section the address belongs to
        boolean isAdminAddress = address.getAdmin() != null;

        addressService.deleteAddress(id);

        if (isAdminAddress) {
            return "redirect:/adminDashboard?section=addresses&addressType=admin";
        }

        return "redirect:/adminDashboard?section=addresses&addressType=employee";
    }

}
