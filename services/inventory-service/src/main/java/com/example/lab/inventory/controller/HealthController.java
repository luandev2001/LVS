package com.example.lab.inventory.controller;

import java.time.Instant;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class HealthController {
    @Value("${INSTANCE_ID:local}")
    private String instanceId;

    @GetMapping("/benchmark/instance")
    public Map<String, String> instance() {
        return Map.of(
                "instanceId", instanceId
        );
    }

    @GetMapping("/internal/bootstrap")
    Map<String, Object> bootstrap() {
        return Map.of(
            "service", "inventory-service",
            "phase", "PHASE-0",
            "status", "UP",
            "timestamp", Instant.now().toString()
        );
    }
}
