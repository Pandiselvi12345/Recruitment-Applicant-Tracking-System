package com.example.springapp.model;

import com.example.springapp.enums.EvaluationStatus;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "evaluations")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "interview_id")
    private Interview interview;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "evaluator_id")
    private User evaluator;

    private Integer score;

    private String feedback;

    private String recommendation;

    @Enumerated(EnumType.STRING)
    private EvaluationStatus status;

    @Column(name = "created_at")
    private java.time.LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { this.createdAt = java.time.LocalDateTime.now(); }
}
