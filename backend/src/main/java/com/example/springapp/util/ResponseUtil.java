package com.example.springapp.util;

import org.springframework.http.ResponseEntity;
import java.util.Map;

public class ResponseUtil {
    public static ResponseEntity<Map<String, Object>> success(String message) {
        return ResponseEntity.ok(Map.of("message", message, "success", true));
    }

    public static ResponseEntity<Map<String, Object>> success(String message, Object data) {
        return ResponseEntity.ok(Map.of("message", message, "success", true, "data", data));
    }
}
