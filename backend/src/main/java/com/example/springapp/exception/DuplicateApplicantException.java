package com.example.springapp.exception;

public class DuplicateApplicantException extends RuntimeException {
    public DuplicateApplicantException(String message) {
        super(message);
    }
}
