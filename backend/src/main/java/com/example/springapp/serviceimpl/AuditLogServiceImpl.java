package com.example.springapp.serviceimpl;

import com.example.springapp.model.AuditLog;
import com.example.springapp.repository.AuditLogRepository;
import com.example.springapp.service.AuditLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;

    @Override
    public void log(Long userId, String action, String entity, Long entityId) {
        auditLogRepository.save(AuditLog.builder()
                .userId(userId)
                .action(action)
                .entity(entity)
                .entityId(entityId)
                .createdAt(LocalDateTime.now())
                .build());
    }

    @Override
    public List<AuditLog> getAll() {
        return auditLogRepository.findAll();
    }
}
