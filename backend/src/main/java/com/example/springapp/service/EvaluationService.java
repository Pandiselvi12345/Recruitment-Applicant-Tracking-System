package com.example.springapp.service;

import com.example.springapp.dto.EvaluationRequest;
import com.example.springapp.model.Evaluation;
import java.util.List;

public interface EvaluationService {
    Evaluation submit(EvaluationRequest request);
    List<Evaluation> getAll();
    Evaluation getById(Long id);
    Evaluation update(Long id, EvaluationRequest request);
    List<Evaluation> getConsensus(Long interviewId);
}
