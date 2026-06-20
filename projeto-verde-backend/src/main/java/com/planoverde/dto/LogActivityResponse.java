package com.planoverde.dto;

import com.planoverde.entity.LogActivity.ActivityType;

import java.time.LocalDateTime;

/** DTO de resposta para uma atividade de manejo (usado na timeline). */
public record LogActivityResponse(
        Long id,
        ActivityType activityType,
        String activityTypeLabel,
        String description,
        LocalDateTime registeredAt
) {}

