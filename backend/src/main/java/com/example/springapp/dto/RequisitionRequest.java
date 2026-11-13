package com.example.springapp.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Data
public class RequisitionRequest {
    private String title;
    private Long departmentId;
    private String department;
    private Long hiringManagerId;
    private BigDecimal ctcBudget;
    private LocalDate targetDate;
    private String location;
    private Integer openings;
    private String description;
}
