package com.example.springapp.serviceimpl;

import com.example.springapp.dto.InterviewRequest;
import com.example.springapp.enums.InterviewStatus;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Application;
import com.example.springapp.model.Interview;
import com.example.springapp.model.User;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.InterviewRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.repository.AuditLogRepository;
import com.example.springapp.model.AuditLog;
import com.example.springapp.service.InterviewService;
import com.example.springapp.service.NotificationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class InterviewServiceImpl implements InterviewService {

    private final InterviewRepository interviewRepository;
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final NotificationService notificationService;
    private final AuditLogRepository auditLogRepository;

    @Override
    public Interview schedule(InterviewRequest request) {
        Application application = applicationRepository.findById(request.getApplicationId())
                .orElseThrow(() -> new ResourceNotFoundException("Application not found"));
        User interviewer = null;
        if (request.getInterviewerId() != null)
            interviewer = userRepository.findById(request.getInterviewerId()).orElse(null);

        Interview interview = Interview.builder()
                .application(application)
                .interviewer(interviewer)
                .scheduledAt(request.getScheduledAt())
                .round(request.getRound())
                .mode(request.getMode())
                .interviewerName(request.getInterviewerName())
                .meetingLink(request.getMeetingLink())
                .notes(request.getNotes())
                .status(InterviewStatus.SCHEDULED)
                .build();
        Interview saved = interviewRepository.save(interview);
        auditLogRepository.save(AuditLog.builder().action("CREATE").entity("Interview").entityId(saved.getId()).createdAt(java.time.LocalDateTime.now()).build());
        try {
            String candidateName = application.getCandidate() != null ? application.getCandidate().getName() : "Candidate";
            notificationService.send(1L, "Interview scheduled for " + candidateName + " on " + request.getScheduledAt(), "APP");
        } catch (Exception ignored) {}
        return saved;
    }

    @Override
    public List<Interview> getAll() {
        return interviewRepository.findAll();
    }

    @Override
    public Interview update(Long id, InterviewRequest request) {
        Interview interview = getById(id);
        if (request.getScheduledAt() != null) {
            interview.setScheduledAt(request.getScheduledAt());
            interview.setStatus(InterviewStatus.RESCHEDULED);
        }
        if (request.getMeetingLink() != null) interview.setMeetingLink(request.getMeetingLink());
        if (request.getMode() != null) interview.setMode(request.getMode());
        if (request.getInterviewerName() != null) interview.setInterviewerName(request.getInterviewerName());
        if (request.getNotes() != null) interview.setNotes(request.getNotes());
        Interview updatedInterview = interviewRepository.save(interview);
        auditLogRepository.save(AuditLog.builder().action("UPDATE").entity("Interview").entityId(id).createdAt(java.time.LocalDateTime.now()).build());
        return updatedInterview;
    }

    @Override
    public Interview getById(Long id) {
        return interviewRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found with id: " + id));
    }

    @Override
    public List<Interview> getByApplication(Long applicationId) {
        return interviewRepository.findByApplicationId(applicationId);
    }

    @Override
    public void cancel(Long id) {
        Interview interview = getById(id);
        interview.setStatus(InterviewStatus.CANCELLED);
        interviewRepository.save(interview);
    }
}
