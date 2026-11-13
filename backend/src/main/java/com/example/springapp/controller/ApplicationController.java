package com.example.springapp.controller;

import com.example.springapp.dto.ApplicationRequest;
import com.example.springapp.model.Application;
import com.example.springapp.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<Application> create(@RequestBody ApplicationRequest request) {
        return ResponseEntity.ok(applicationService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAll() {
        return ResponseEntity.ok(applicationService.getAll());
    }

    @GetMapping("/pipeline/{requisitionId}")
    public ResponseEntity<List<Application>> getPipeline(@PathVariable Long requisitionId) {
        return ResponseEntity.ok(applicationService.getPipeline(requisitionId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Application> getById(@PathVariable Long id) {
        return ResponseEntity.ok(applicationService.getById(id));
    }

    @PutMapping("/{id}/move")
    public ResponseEntity<Application> moveStage(@PathVariable Long id, @RequestBody java.util.Map<String, String> body) {
        return ResponseEntity.ok(applicationService.moveStage(id, body.get("stage")));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        applicationService.delete(id);
        return ResponseEntity.ok("Application withdrawn");
    }
}
