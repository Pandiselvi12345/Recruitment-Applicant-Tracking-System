package com.example.springapp.model;

import com.example.springapp.enums.OfferStatus;
import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "offers")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Offer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.EAGER)
    @JoinColumn(name = "application_id")
    private Application application;

    @Column(name = "ctc_offered", precision = 15, scale = 2)
    private BigDecimal ctcOffered;

    @Column(name = "joining_date")
    private LocalDate joiningDate;

    @Column(name = "expiry_date")
    private LocalDate expiryDate;

    private String remarks;

    @Enumerated(EnumType.STRING)
    private OfferStatus status;

    @Column(name = "sent_at")
    private LocalDateTime sentAt;
}
