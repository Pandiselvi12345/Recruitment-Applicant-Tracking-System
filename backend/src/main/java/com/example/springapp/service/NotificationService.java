package com.example.springapp.service;

import com.example.springapp.model.Notification;
import java.util.List;

public interface NotificationService {
    Notification send(Long userId, String message, String channel);
    List<Notification> getAll();
    List<Notification> getUnread(Long userId);
    void markRead(Long id);
    void markAllRead();
}
