package com.example.springapp.model;

import com.example.springapp.enums.ApplicationSource;
import com.example.springapp.enums.ApplicationStage;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "applications")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "requisition_id")
    @JsonIgnoreProperties({"applications", "hibernateLazyInitializer"})
    private JobRequisition requisition;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "candidate_id")
    @JsonIgnoreProperties({"applications", "hibernateLazyInitializer"})
    private Candidate candidate;

    @Column(name = "resume_url")
    private String resumeUrl;

    @Enumerated(EnumType.STRING)
    private ApplicationSource source;

    @Enumerated(EnumType.STRING)
    private ApplicationStage stage;

    @Column(name = "applied_date")
    private LocalDateTime appliedDate;
}
