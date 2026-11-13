package com.example.springapp.model;

import com.example.springapp.enums.InterviewStatus;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "interviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Interview {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "application_id")
    @JsonIgnoreProperties({"interviews", "hibernateLazyInitializer"})
    private Application application;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "interviewer_id")
    @JsonIgnoreProperties({"interviews", "hibernateLazyInitializer"})
    private User interviewer;

    @Column(name = "scheduled_at")
    private LocalDateTime scheduledAt;

    private String round;

    private String mode;

    private String interviewerName;

    private String meetingLink;

    private String notes;

    @Enumerated(EnumType.STRING)
    private InterviewStatus status;
}
