package com.example.springapp.controller;

import com.example.springapp.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

    private final AnalyticsService analyticsService;

    @GetMapping("/summary")
    public ResponseEntity<Map<String, Object>> getSummary() {
        return ResponseEntity.ok(analyticsService.getSummary());
    }

    @GetMapping("/funnel")
    public ResponseEntity<Map<String, Object>> getFunnel() {
        return ResponseEntity.ok(analyticsService.getRecruitmentFunnel());
    }

    @GetMapping("/trends")
    public ResponseEntity<Object> getTrends() {
        return ResponseEntity.ok(analyticsService.getTrends());
    }

    @GetMapping("/time-to-fill")
    public ResponseEntity<Map<String, Object>> getTimeToFill() {
        return ResponseEntity.ok(analyticsService.getTimeToFill());
    }

    @GetMapping("/source-performance")
    public ResponseEntity<Map<String, Object>> getSourcePerformance() {
        return ResponseEntity.ok(analyticsService.getSourcePerformance());
    }
}
