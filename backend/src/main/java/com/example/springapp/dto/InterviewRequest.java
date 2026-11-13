package com.example.springapp.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class InterviewRequest {
    private Long applicationId;
    private Long interviewerId;
    private LocalDateTime scheduledAt;
    private String round;
    private String mode;
    private String interviewerName;
    private String meetingLink;
    private String notes;
}
