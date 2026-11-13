package com.example.springapp.controller;

import com.example.springapp.dto.EvaluationRequest;
import com.example.springapp.model.Evaluation;
import com.example.springapp.service.EvaluationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/evaluations")
@RequiredArgsConstructor
public class EvaluationController {

    private final EvaluationService evaluationService;

    @GetMapping
    public ResponseEntity<List<Evaluation>> getAll() {
        return ResponseEntity.ok(evaluationService.getAll());
    }

    @PostMapping
    public ResponseEntity<Evaluation> submit(@RequestBody EvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.submit(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Evaluation> getById(@PathVariable Long id) {
        return ResponseEntity.ok(evaluationService.getById(id));
    }

    @GetMapping("/consensus/{interviewId}")
    public ResponseEntity<List<Evaluation>> getConsensus(@PathVariable Long interviewId) {
        return ResponseEntity.ok(evaluationService.getConsensus(interviewId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Evaluation> update(@PathVariable Long id, @RequestBody EvaluationRequest request) {
        return ResponseEntity.ok(evaluationService.update(id, request));
    }
}
