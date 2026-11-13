package com.example.springapp.dto;

import lombok.Data;

@Data
public class ApplicationRequest {
    private Long requisitionId;
    private Long candidateId;
    private String resumeUrl;
    private String source;
}
