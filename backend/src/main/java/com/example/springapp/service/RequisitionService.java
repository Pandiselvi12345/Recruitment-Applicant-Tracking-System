package com.example.springapp.service;

import com.example.springapp.dto.RequisitionRequest;
import com.example.springapp.model.JobRequisition;
import java.util.List;

public interface RequisitionService {
    JobRequisition create(RequisitionRequest request);
    List<JobRequisition> getAll();
    JobRequisition getById(Long id);
    JobRequisition updateStatus(Long id, String status);
    void delete(Long id);
}
