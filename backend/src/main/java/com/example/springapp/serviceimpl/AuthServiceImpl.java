package com.example.springapp.serviceimpl;

import com.example.springapp.dto.LoginRequest;
import com.example.springapp.dto.RegisterRequest;
import com.example.springapp.dto.JwtResponse;
import com.example.springapp.enums.Role;
import com.example.springapp.exception.DuplicateApplicantException;
import com.example.springapp.model.User;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.security.JwtUtil;
import com.example.springapp.service.AuthService;
import com.example.springapp.validation.EmailValidator;
import com.example.springapp.validation.NameValidator;
import com.example.springapp.validation.PasswordValidator;
import com.example.springapp.validation.PhoneValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    @Override
    public JwtResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new BadCredentialsException("Invalid credentials. Please check your email and password."));
        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash()))
            throw new BadCredentialsException("Invalid credentials. Please check your email and password.");
        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole().name(), user.getId());
        return new JwtResponse(token, user.getRole().name(), user.getEmail(), user.getId());
    }

    @Override
    public String register(RegisterRequest request) {
        NameValidator.validate(request.getName());
        PhoneValidator.validate(request.getPhoneNumber());
        if (!EmailValidator.isValid(request.getEmail()))
            throw new IllegalArgumentException("Please enter a valid email address");
        if (!PasswordValidator.isValid(request.getPassword()))
            throw new IllegalArgumentException("Password must meet security requirements");
        if (userRepository.existsByEmail(request.getEmail()))
            throw new DuplicateApplicantException("This email is already registered");

        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .phoneNumber(request.getPhoneNumber())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .role(Role.valueOf(request.getRole().toUpperCase()))
                .createdDate(LocalDateTime.now())
                .active(true)
                .build();
        userRepository.save(user);
        return "Registration successful! Please verify your email.";
    }
}
