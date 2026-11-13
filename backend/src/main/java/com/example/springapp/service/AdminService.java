package com.example.springapp.service;

import com.example.springapp.model.User;
import java.util.List;

public interface AdminService {
    List<User> getAllUsers();
    User changeRole(Long userId, String role);
    User suspend(Long userId);
    User activate(Long userId);
}
