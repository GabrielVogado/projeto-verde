package com.planoverde.dto;

import java.math.BigDecimal;

/** DTO de resposta de fazenda para o dashboard. */
public record FarmResponse(
        Long id,
        String name,
        String location,
        BigDecimal latitude,
        BigDecimal longitude,
        String mainCrop,
        String photoUrl,
        long totalActivities,
        long totalBatches
) {}

