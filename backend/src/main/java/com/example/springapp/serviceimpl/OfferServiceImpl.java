package com.example.springapp.serviceimpl;

import com.example.springapp.dto.OfferRequest;
import com.example.springapp.enums.OfferStatus;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Application;
import com.example.springapp.model.Offer;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.OfferRepository;
import com.example.springapp.service.AuditLogService;
import com.example.springapp.service.NotificationService;
import com.example.springapp.service.OfferService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;



@Service
@RequiredArgsConstructor
public class OfferServiceImpl implements OfferService {

    private final OfferRepository offerRepository;
    private final ApplicationRepository applicationRepository;
    private final NotificationService notificationService;
    private final AuditLogService auditLogService;

    private String candidateName(Application app) {
        return app.getCandidate() != null ? app.getCandidate().getName() : "Candidate";
    }

    @Override
    public Offer create(OfferRequest request) {
        Application application = applicationRepository.findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        Offer offer = Offer.builder()
                .application(application)
                .ctcOffered(request.getCtcOffered() != null ? request.getCtcOffered() : request.getCtc())
                .joiningDate(request.getJoiningDate())
                .expiryDate(request.getExpiryDate())
                .remarks(request.getRemarks())
                .status(OfferStatus.DRAFTED)
                .build();
        Offer saved = offerRepository.save(offer);
        auditLogService.log(1L, "CREATE", "Offer", saved.getId());
        notificationService.send(1L, "Offer created for " + candidateName(application), "APP");
        return offer;
    }

    @Override
    public java.util.List<Offer> getAll() {
        return offerRepository.findAll();
    }

    @Override
    public Offer getById(Long id) {
        return offerRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Offer not found with id: " + id));
    }

    @Override
    public Offer approve(Long id) {
        Offer offer = getById(id);
        offer.setStatus(OfferStatus.APPROVED);
        offerRepository.save(offer);
        auditLogService.log(1L, "APPROVE", "Offer", id);
        notificationService.send(1L, "Offer approved for " + candidateName(offer.getApplication()), "APP");
        return offer;
    }

    @Override
    public Offer send(Long id) {
        Offer offer = getById(id);
        if (offer.getStatus() != OfferStatus.APPROVED)
            throw new IllegalStateException("Offer must be approved before sending");
        offer.setStatus(OfferStatus.SENT);
        offer.setSentAt(LocalDateTime.now());
        offerRepository.save(offer);
        auditLogService.log(1L, "SEND", "Offer", id);
        notificationService.send(1L, "Offer sent to " + candidateName(offer.getApplication()), "APP");
        return offer;
    }

    @Override
    public Offer respond(Long id, String response) {
        Offer offer = getById(id);
        OfferStatus newStatus = OfferStatus.valueOf(response.toUpperCase());
        offer.setStatus(newStatus);
        offerRepository.save(offer);
        Application app = offer.getApplication();
        if (newStatus == OfferStatus.ACCEPTED) {
            app.setStage(com.example.springapp.enums.ApplicationStage.JOINED);
            applicationRepository.save(app);
            notificationService.send(1L, candidateName(app) + " accepted the offer and is now JOINED!", "APP");
        } else if (newStatus == OfferStatus.DECLINED) {
            app.setStage(com.example.springapp.enums.ApplicationStage.REJECTED);
            applicationRepository.save(app);
            notificationService.send(1L, candidateName(app) + " declined the offer.", "APP");
        }
        return offer;
    }

    @Override
    public void delete(Long id) {
        Offer offer = getById(id);
        if (offer.getStatus() != OfferStatus.DRAFTED)
            throw new IllegalStateException("Only DRAFTED offers can be deleted");
        offerRepository.deleteById(id);
    }
}
