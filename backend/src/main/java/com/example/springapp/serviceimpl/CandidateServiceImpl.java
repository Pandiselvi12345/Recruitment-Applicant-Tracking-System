package com.example.springapp.serviceimpl;

import com.example.springapp.exception.DuplicateApplicantException;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Candidate;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.CandidateRepository;
import com.example.springapp.repository.EvaluationRepository;
import com.example.springapp.repository.InterviewRepository;
import com.example.springapp.repository.OfferRepository;
import com.example.springapp.repository.AuditLogRepository;
import com.example.springapp.model.AuditLog;
import com.example.springapp.service.CandidateService;
import com.example.springapp.validation.NameValidator;
import com.example.springapp.validation.PhoneValidator;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CandidateServiceImpl implements CandidateService {

    private final CandidateRepository candidateRepository;
    private final ApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;
    private final EvaluationRepository evaluationRepository;
    private final OfferRepository offerRepository;
    private final AuditLogRepository auditLogRepository;

    @Override
    public Candidate create(Candidate candidate) {
        NameValidator.validate(candidate.getName());
        if (candidate.getPhoneNumber() != null && !candidate.getPhoneNumber().isBlank())
            PhoneValidator.validate(candidate.getPhoneNumber());
        if (candidateRepository.existsByEmail(candidate.getEmail()))
            throw new DuplicateApplicantException("Candidate with this email already exists");
        candidate.setCreatedDate(LocalDateTime.now());
        Candidate saved = candidateRepository.save(candidate);
        auditLogRepository.save(AuditLog.builder().action("CREATE").entity("Candidate").entityId(saved.getId()).createdAt(LocalDateTime.now()).build());
        return saved;
    }

    @Override
    public Candidate getById(Long id) {
        return candidateRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found with id: " + id));
    }

    @Override
    public List<Candidate> getAll() {
        return candidateRepository.findAll();
    }

    @Override
    public Candidate update(Long id, Candidate updated) {
        Candidate existing = getById(id);
        NameValidator.validate(updated.getName());
        if (updated.getPhoneNumber() != null && !updated.getPhoneNumber().isBlank())
            PhoneValidator.validate(updated.getPhoneNumber());
        existing.setName(updated.getName());
        existing.setPhoneNumber(updated.getPhoneNumber());
        existing.setResumeUrl(updated.getResumeUrl());
        existing.setSkills(updated.getSkills());
        existing.setExperience(updated.getExperience());
        existing.setCurrentCompany(updated.getCurrentCompany());
        Candidate updated2 = candidateRepository.save(existing);
        auditLogRepository.save(AuditLog.builder().action("UPDATE").entity("Candidate").entityId(id).createdAt(LocalDateTime.now()).build());
        return updated2;
    }

    @Override
    public void delete(Long id) {
        getById(id);
        List<com.example.springapp.model.Application> apps = applicationRepository.findByCandidateId(id);
        for (com.example.springapp.model.Application app : apps) {
            List<com.example.springapp.model.Interview> interviews = interviewRepository.findByApplicationId(app.getId());
            for (com.example.springapp.model.Interview interview : interviews) {
                evaluationRepository.deleteAll(evaluationRepository.findByInterviewId(interview.getId()));
            }
            interviewRepository.deleteAll(interviews);
            offerRepository.deleteAll(offerRepository.findAllByApplicationId(app.getId()));
        }
        applicationRepository.deleteAll(apps);
        candidateRepository.deleteById(id);
        auditLogRepository.save(AuditLog.builder().action("DELETE").entity("Candidate").entityId(id).createdAt(LocalDateTime.now()).build());
    }
}
