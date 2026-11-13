package com.example.springapp.validation;

import com.example.springapp.exception.InvalidPhoneException;

public class PhoneValidator {
    public static void validate(String phone) {
        if (phone == null || phone.isBlank()) throw new InvalidPhoneException("Phone Number is required");
        if (!phone.matches("\\d{10}")) throw new InvalidPhoneException("Phone Number must be exactly 10 digits long");
    }
}
