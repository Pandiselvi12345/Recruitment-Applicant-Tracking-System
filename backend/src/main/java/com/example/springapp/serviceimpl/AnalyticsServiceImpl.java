package com.example.springapp.serviceimpl;

import com.example.springapp.enums.ApplicationSource;
import com.example.springapp.enums.ApplicationStage;
import com.example.springapp.enums.RequisitionStatus;
import com.example.springapp.repository.ApplicationRepository;
import com.example.springapp.repository.CandidateRepository;
import com.example.springapp.repository.JobRequisitionRepository;
import com.example.springapp.repository.OfferRepository;
import com.example.springapp.service.AnalyticsService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Month;
import java.time.format.TextStyle;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AnalyticsServiceImpl implements AnalyticsService {

    private final ApplicationRepository applicationRepository;
    private final CandidateRepository candidateRepository;
    private final JobRequisitionRepository jobRequisitionRepository;
    private final OfferRepository offerRepository;

    @Override
    public Map<String, Object> getSummary() {
        Map<String, Object> summary = new LinkedHashMap<>();
        summary.put("totalApplications", applicationRepository.findAll().size());
        summary.put("totalCandidates", candidateRepository.findAll().size());
        long activeReq = jobRequisitionRepository.findAll().stream()
            .filter(r -> r.getStatus() != RequisitionStatus.CLOSED).count();
        summary.put("activeRequisitions", activeReq);
        long scheduledInterviews = 0;
        summary.put("scheduledInterviews", scheduledInterviews);
        long pendingOffers = offerRepository.findAll().stream()
            .filter(o -> o.getStatus() == com.example.springapp.enums.OfferStatus.DRAFTED ||
                         o.getStatus() == com.example.springapp.enums.OfferStatus.APPROVED ||
                         o.getStatus() == com.example.springapp.enums.OfferStatus.SENT).count();
        summary.put("pendingOffers", pendingOffers);
        long hired = applicationRepository.findByStage(ApplicationStage.JOINED).size();
        summary.put("hiredThisMonth", hired);
        // Avg time to hire
        double avgDays = applicationRepository.findByStage(ApplicationStage.JOINED).stream()
            .filter(a -> a.getAppliedDate() != null)
            .mapToLong(a -> java.time.temporal.ChronoUnit.DAYS.between(a.getAppliedDate(), java.time.LocalDateTime.now()))
            .average().orElse(0);
        summary.put("avgTimeToHire", Math.round(avgDays));
        Map<String, Long> stageCounts = new LinkedHashMap<>();
        for (ApplicationStage stage : ApplicationStage.values()) {
            stageCounts.put(stage.name(), (long) applicationRepository.findByStage(stage).size());
        }
        summary.put("stageCounts", stageCounts);
        return summary;
    }

    @Override
    public Map<String, Object> getRecruitmentFunnel() {
        Map<String, Object> funnel = new LinkedHashMap<>();
        for (ApplicationStage stage : ApplicationStage.values()) {
            funnel.put(stage.name(), applicationRepository.findByStage(stage).size());
        }
        return funnel;
    }

    @Override
    public List<Map<String, Object>> getTrends() {
        List<Map<String, Object>> trends = new ArrayList<>();
        var all = applicationRepository.findAll();
        Map<Month, Long> appByMonth = all.stream()
            .filter(a -> a.getAppliedDate() != null)
            .collect(Collectors.groupingBy(a -> a.getAppliedDate().getMonth(), Collectors.counting()));
        Map<Month, Long> hiredByMonth = all.stream()
            .filter(a -> a.getStage() == ApplicationStage.JOINED && a.getAppliedDate() != null)
            .collect(Collectors.groupingBy(a -> a.getAppliedDate().getMonth(), Collectors.counting()));
        for (Month month : Month.values()) {
            if (appByMonth.containsKey(month)) {
                Map<String, Object> row = new LinkedHashMap<>();
                row.put("month", month.getDisplayName(TextStyle.SHORT, Locale.ENGLISH));
                row.put("applications", appByMonth.getOrDefault(month, 0L));
                row.put("hired", hiredByMonth.getOrDefault(month, 0L));
                trends.add(row);
            }
        }
        return trends;
    }

    @Override
    public Map<String, Object> getTimeToFill() {
        return Map.of("message", "Time-to-fill analytics coming soon");
    }

    @Override
    public Map<String, Object> getSourcePerformance() {
        Map<String, Object> result = new LinkedHashMap<>();
        for (ApplicationSource source : ApplicationSource.values()) {
            long count = applicationRepository.findAll().stream()
                    .filter(a -> a.getSource() == source).count();
            result.put(source.name(), count);
        }
        return result;
    }
}
