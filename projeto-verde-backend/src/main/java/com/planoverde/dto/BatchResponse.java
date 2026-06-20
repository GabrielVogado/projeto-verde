package com.planoverde.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

/**
 * DTO de resposta completa do lote — usado no portal público do consumidor e do fiscal.
 */
public record BatchResponse(
        Long id,
        UUID publicId,
        String label,
        LocalDateTime closedAt,
        FarmSummary farm,
        List<LogActivityResponse> activities
) {

    /** Resumo da fazenda exibido no cabeçalho do portal público. */
    public record FarmSummary(
            String name,
            String location,
            String mainCrop,
            String photoUrl
    ) {}
}

