package com.example.springapp.model;

import com.example.springapp.enums.RequisitionStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "job_requisitions")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class JobRequisition {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(length = 200)
    private String title;

    @Column(name = "department_id")
    private Long departmentId;

    @Column(name = "department")
    private String department;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "hiring_manager_id")
    private User hiringManager;

    @Column(name = "ctc_budget", precision = 15, scale = 2)
    private BigDecimal ctcBudget;

    @Enumerated(EnumType.STRING)
    private RequisitionStatus status;

    @Column(name = "target_date")
    private LocalDate targetDate;

    private String location;

    private Integer openings;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "created_at")
    private java.time.LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() { this.createdAt = java.time.LocalDateTime.now(); }
}
