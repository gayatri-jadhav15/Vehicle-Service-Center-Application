
package com.tka.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import com.tka.model.Customer;
import com.tka.service.CustomerService;

import jakarta.servlet.http.HttpSession;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
@Controller
public class CustomerPageController {

    @Autowired
    private CustomerService customerService;

    @PostMapping("/admin/customer/save")
    public String saveCustomer(
            @ModelAttribute Customer customer,
            HttpSession session) {

        if (session.getAttribute("loginId") == null ||
            !"Admin".equalsIgnoreCase(
                (String) session.getAttribute("loginType"))) {

            return "redirect:/login";
        }

        customerService.saveCustomer(customer);

        return "redirect:/adminDashboard?section=customers";
    }
    

    @GetMapping("/admin/customer/edit/{id}")
    public String editCustomer(
        @PathVariable int id,
        Model model,
        HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    Customer customer = customerService.getCustomerById(id);

    if (customer == null) {
        return "redirect:/adminDashboard?section=customers";
    }

    model.addAttribute("customer", customer);

    return "modules/editCustomer";
}
    
    

  @PostMapping("/admin/customer/update")
  public String updateCustomer(
        @ModelAttribute Customer customer,
        HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    customerService.updateCustomer(customer);

    return "redirect:/adminDashboard?section=customers";
}
     

   @PostMapping("/admin/customer/delete/{id}")
   public String deleteCustomer(
        @PathVariable int id,
        HttpSession session) {

    if (session.getAttribute("loginId") == null ||
        !"Admin".equalsIgnoreCase(
            (String) session.getAttribute("loginType"))) {

        return "redirect:/login";
    }

    customerService.deleteCustomer(id);

    return "redirect:/adminDashboard?section=customers";
}


}
