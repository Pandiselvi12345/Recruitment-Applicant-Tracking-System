package com.example.springapp.serviceimpl;

import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.User;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.service.UserService;
import com.example.springapp.validation.NameValidator;
import com.example.springapp.validation.PhoneValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;

    @Override
    public User getById(Long id) {
        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    @Override
    public List<User> getAll() {
        return userRepository.findAll();
    }

    @Override
    public User update(Long id, User updated) {
        User user = getById(id);
        NameValidator.validate(updated.getName());
        PhoneValidator.validate(updated.getPhoneNumber());
        user.setName(updated.getName());
        user.setPhoneNumber(updated.getPhoneNumber());
        return userRepository.save(user);
    }

    @Override
    public void deactivate(Long id) {
        User user = getById(id);
        user.setActive(false);
        userRepository.save(user);
    }

    @Override
    public void activate(Long id) {
        User user = getById(id);
        user.setActive(true);
        userRepository.save(user);
    }
}
