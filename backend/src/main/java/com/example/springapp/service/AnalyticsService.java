package com.example.springapp.service;

import java.util.Map;

public interface AnalyticsService {
    Map<String, Object> getSummary();
    Map<String, Object> getRecruitmentFunnel();
    java.util.List<Map<String, Object>> getTrends();
    Map<String, Object> getTimeToFill();
    Map<String, Object> getSourcePerformance();
}
