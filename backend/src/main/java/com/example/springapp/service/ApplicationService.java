package com.example.springapp.service;

import com.example.springapp.dto.ApplicationRequest;
import com.example.springapp.model.Application;
import java.util.List;

public interface ApplicationService {
    Application create(ApplicationRequest request);
    List<Application> getAll();
    List<Application> getPipeline(Long requisitionId);
    Application moveStage(Long id, String stage);
    Application getById(Long id);
    void delete(Long id);
}
