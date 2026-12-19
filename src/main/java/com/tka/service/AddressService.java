package com.tka.service;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.AddressDao;
import com.tka.model.Address;

@Service
public class AddressService {

    @Autowired
    private AddressDao addressDao;

    // Insert Address
    public Address saveAddress(Address address) {
        return addressDao.save(address);
    }

    // Get All Addresses
    public List<Address> getAllAddresses() {
        return addressDao.findAll();
    }

    // Get Address By ID
    public Address getAddressById(int id) {
        return addressDao.findById(id).orElse(null);
    }

    // Update Address
    public Address updateAddress(Address address) {
        return addressDao.save(address);
    }

    // Delete Address
    public void deleteAddress(int id) {
        addressDao.deleteById(id);
    }
}
