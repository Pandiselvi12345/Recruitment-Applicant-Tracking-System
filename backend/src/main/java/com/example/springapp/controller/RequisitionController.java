package com.example.springapp.controller;

import com.example.springapp.dto.RequisitionRequest;
import com.example.springapp.model.JobRequisition;
import com.example.springapp.service.RequisitionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/requisitions")
@RequiredArgsConstructor
public class RequisitionController {

    private final RequisitionService requisitionService;

    @PostMapping
    public ResponseEntity<JobRequisition> create(@RequestBody RequisitionRequest request) {
        return ResponseEntity.ok(requisitionService.create(request));
    }

    @GetMapping
    public ResponseEntity<List<JobRequisition>> getAll() {
        return ResponseEntity.ok(requisitionService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<JobRequisition> getById(@PathVariable Long id) {
        return ResponseEntity.ok(requisitionService.getById(id));
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<JobRequisition> updateStatus(@PathVariable Long id, @RequestParam String status) {
        return ResponseEntity.ok(requisitionService.updateStatus(id, status));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Long id) {
        requisitionService.delete(id);
        return ResponseEntity.ok("Requisition deleted");
    }
}
