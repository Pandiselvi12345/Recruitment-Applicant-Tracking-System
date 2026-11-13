package com.example.springapp.service;

import com.example.springapp.model.AuditLog;
import java.util.List;

public interface AuditLogService {
    void log(Long userId, String action, String entity, Long entityId);
    List<AuditLog> getAll();
}
