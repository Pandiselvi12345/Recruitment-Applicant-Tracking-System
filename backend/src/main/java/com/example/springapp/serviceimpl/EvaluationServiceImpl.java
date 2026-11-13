package com.example.springapp.serviceimpl;

import com.example.springapp.dto.EvaluationRequest;
import com.example.springapp.enums.EvaluationStatus;
import com.example.springapp.exception.ResourceNotFoundException;
import com.example.springapp.model.Evaluation;
import com.example.springapp.model.Interview;
import com.example.springapp.model.User;
import com.example.springapp.repository.EvaluationRepository;
import com.example.springapp.repository.InterviewRepository;
import com.example.springapp.repository.UserRepository;
import com.example.springapp.service.EvaluationService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class EvaluationServiceImpl implements EvaluationService {

    private final EvaluationRepository evaluationRepository;
    private final InterviewRepository interviewRepository;
    private final UserRepository userRepository;

    @Override
    public Evaluation submit(EvaluationRequest request) {
        Interview interview = interviewRepository.findById(request.getInterviewId())
                .orElseThrow(() -> new ResourceNotFoundException("Interview not found"));
        User evaluator = null;
        if (request.getEvaluatorId() != null)
            evaluator = userRepository.findById(request.getEvaluatorId()).orElse(null);

        Evaluation evaluation = Evaluation.builder()
                .interview(interview)
                .evaluator(evaluator)
                .score(request.getScore())
                .feedback(request.getFeedback())
                .recommendation(request.getRecommendation())
                .status(EvaluationStatus.SUBMITTED)
                .build();
        return evaluationRepository.save(evaluation);
    }

    @Override
    public List<Evaluation> getAll() {
        return evaluationRepository.findAll();
    }

    @Override
    public Evaluation getById(Long id) {
        return evaluationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Evaluation not found with id: " + id));
    }

    @Override
    public Evaluation update(Long id, EvaluationRequest request) {
        Evaluation evaluation = getById(id);
        if (request.getScore() != null) evaluation.setScore(request.getScore());
        if (request.getFeedback() != null) evaluation.setFeedback(request.getFeedback());
        if (request.getRecommendation() != null) evaluation.setRecommendation(request.getRecommendation());
        return evaluationRepository.save(evaluation);
    }

    @Override
    public List<Evaluation> getConsensus(Long interviewId) {
        return evaluationRepository.findByInterviewId(interviewId);
    }
}
