package com.example.springapp.service;

import com.example.springapp.dto.LoginRequest;
import com.example.springapp.dto.RegisterRequest;
import com.example.springapp.dto.JwtResponse;

public interface AuthService {
    JwtResponse login(LoginRequest request);
    String register(RegisterRequest request);
}
