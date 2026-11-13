package com.example.springapp.serviceimpl;

import com.example.springapp.dto.ApplicationRequest;
import com.example.springapp.enums.ApplicationSource;
import com.example.springapp.enums.ApplicationStage;
import com.example.springapp.exception.DuplicateApplicantException;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Application;
import com.example.springapp.model.Candidate;
import com.example.springapp.model.JobRequisition;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.CandidateRepository;
import com.example.springapp.repository.JobRequisitionRepository;
import com.example.springapp.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRequisitionRepository requisitionRepository;

    @Override
    public Application create(ApplicationRequest request) {
        if (applicationRepository.existsByCandidateIdAndRequisitionId(request.getCandidateId(), request.getRequisitionId()))
            throw new DuplicateApplicantException("Candidate has already applied for this requisition");

        Candidate candidate = candidateRepository.findById(request.getCandidateId())
                .orElseThrow(() -> new ResourceNotFoundException("Candidate not found"));
        JobRequisition requisition = requisitionRepository.findById(request.getRequisitionId())
                .orElseThrow(() -> new ResourceNotFoundException("Requisition not found"));

        Application app = Application.builder()
                .candidate(candidate)
                .requisition(requisition)
                .resumeUrl(request.getResumeUrl())
                .source(ApplicationSource.valueOf(request.getSource().toUpperCase()))
                .stage(ApplicationStage.APPLIED)
                .appliedDate(LocalDateTime.now())
                .build();
        return applicationRepository.save(app);
    }

    @Override
    public List<Application> getAll() {
        return applicationRepository.findAll();
    }

    @Override
    public List<Application> getPipeline(Long requisitionId) {
        return applicationRepository.findByRequisitionId(requisitionId);
    }

    @Override
    public Application moveStage(Long id, String stage) {
        Application app = getById(id);
        app.setStage(ApplicationStage.valueOf(stage.toUpperCase()));
        return applicationRepository.save(app);
    }

    @Override
    public Application getById(Long id) {
        return applicationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Application not found with id: " + id));
    }

    @Override
    public void delete(Long id) {
        getById(id);
        applicationRepository.deleteById(id);
    }
}
