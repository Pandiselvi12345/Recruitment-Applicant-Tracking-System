package com.example.springapp.repository;

import com.example.springapp.model.JobRequisition;
import com.example.springapp.enums.RequisitionStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface JobRequisitionRepository extends JpaRepository<JobRequisition, Long> {
    List<JobRequisition> findByStatus(RequisitionStatus status);
}
