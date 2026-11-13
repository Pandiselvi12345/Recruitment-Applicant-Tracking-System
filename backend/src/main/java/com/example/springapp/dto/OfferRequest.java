package com.example.springapp.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class OfferRequest {
    private Long applicationId;
    private java.math.BigDecimal ctcOffered;
    private java.math.BigDecimal ctc;
    private java.time.LocalDate joiningDate;
    private java.time.LocalDate expiryDate;
    private String remarks;
}
