package com.example.springapp.service;

import com.example.springapp.dto.InterviewRequest;
import com.example.springapp.model.Interview;
import java.util.List;

public interface InterviewService {
    Interview schedule(InterviewRequest request);
    List<Interview> getAll();
    Interview update(Long id, InterviewRequest request);
    Interview getById(Long id);
    List<Interview> getByApplication(Long applicationId);
    void cancel(Long id);
}
