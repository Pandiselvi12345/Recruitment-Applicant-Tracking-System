package com.example.springapp.serviceimpl;

import com.example.springapp.dto.RequisitionRequest;
import com.example.springapp.enums.RequisitionStatus;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.JobRequisition;
import com.example.springapp.model.User;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.InterviewRepository;
import com.example.springapp.repository.JobRequisitionRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.service.RequisitionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class RequisitionServiceImpl implements RequisitionService {

    private final JobRequisitionRepository requisitionRepository;
    private final UserRepository userRepository;
    private final ApplicationRepository applicationRepository;
    private final InterviewRepository interviewRepository;

    @Override
    public JobRequisition create(RequisitionRequest request) {
        User hiringManager = null;
        if (request.getHiringManagerId() != null) {
            hiringManager = userRepository.findById(request.getHiringManagerId()).orElse(null);
        }
        JobRequisition req = JobRequisition.builder()
                .title(request.getTitle())
                .departmentId(request.getDepartmentId())
                .department(request.getDepartment())
                .location(request.getLocation())
                .openings(request.getOpenings())
                .description(request.getDescription())
                .hiringManager(hiringManager)
                .ctcBudget(request.getCtcBudget())
                .status(RequisitionStatus.DRAFT)
                .targetDate(request.getTargetDate())
                .build();
        return requisitionRepository.save(req);
    }

    @Override
    public List<JobRequisition> getAll() {
        return requisitionRepository.findAll();
    }

    @Override
    public JobRequisition getById(Long id) {
        return requisitionRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Requisition not found with id: " + id));
    }

    @Override
    public JobRequisition updateStatus(Long id, String status) {
        JobRequisition req = getById(id);
        req.setStatus(RequisitionStatus.valueOf(status.toUpperCase()));
        return requisitionRepository.save(req);
    }

    @Override
    public void delete(Long id) {
        getById(id);
        List<com.example.springapp.model.Application> apps = applicationRepository.findByRequisitionId(id);
        for (com.example.springapp.model.Application app : apps) {
            interviewRepository.deleteAll(interviewRepository.findByApplicationId(app.getId()));
        }
        applicationRepository.deleteAll(apps);
        requisitionRepository.deleteById(id);
    }
}
