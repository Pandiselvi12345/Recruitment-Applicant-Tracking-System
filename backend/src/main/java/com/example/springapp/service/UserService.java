package com.example.springapp.service;

import com.example.springapp.model.User;
import java.util.List;

public interface UserService {
    User getById(Long id);
    List<User> getAll();
    User update(Long id, User user);
    void deactivate(Long id);
    void activate(Long id);
}
