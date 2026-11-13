package com.example.springapp.repository;

import com.example.springapp.model.Application;
import com.example.springapp.enums.ApplicationStage;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByRequisitionId(Long requisitionId);
    List<Application> findByCandidateId(Long candidateId);
    List<Application> findByStage(ApplicationStage stage);
    boolean existsByCandidateIdAndRequisitionId(Long candidateId, Long requisitionId);
}
