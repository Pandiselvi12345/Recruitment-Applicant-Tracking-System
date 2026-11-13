package com.example.springapp.validation;

public class EmailValidator {
    public static boolean isValid(String email) {
        return email != null && email.matches("^[\\w.-]+@[\\w.-]+\\.[a-zA-Z]{2,}$");
    }
}
