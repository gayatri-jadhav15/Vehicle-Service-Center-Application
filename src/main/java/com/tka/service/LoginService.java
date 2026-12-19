package com.tka.service;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.tka.dao.LoginDao;
import com.tka.model.Login;

@Service
public class LoginService {

    @Autowired
    private LoginDao loginDao;

    // Save Login
    public Login saveLogin(Login login) {
        return loginDao.save(login);
    }

    // Get Login By ID
    public Login getLoginById(int id) {
        return loginDao.findById(id).orElse(null);
    }

    // Get Login By Username
    public Login getLoginByUsername(String username) {
        return loginDao.findByUsername(username);
    }

    // Get All Logins
    public java.util.List<Login> getAllLogins() {
        return loginDao.findAll();
    }

    // Delete Login
    public void deleteLogin(int id) {
        loginDao.deleteById(id);
    }
}

