package com.example.springapp.validation;

import com.example.springapp.exception.InvalidNameException;

public class NameValidator {
    public static void validate(String name) {
        if (name == null || name.isBlank()) throw new InvalidNameException("Name is required");
        if (!name.matches("[a-zA-Z ]+")) throw new InvalidNameException("Name must not contain numbers or special characters");
    }
}
