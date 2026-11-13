package com.example.springapp.dto;

import lombok.Data;

@Data
public class EvaluationRequest {
    private Long interviewId;
    private Long evaluatorId;
    private Integer score;
    private String feedback;
    private String recommendation;
}
