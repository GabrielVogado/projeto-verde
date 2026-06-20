package com.planoverde.dto;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Resumo de um lote para a tabela do Histórico de Rastreabilidade.
 */
public record BatchSummaryResponse(
        Long id,
        UUID publicId,
        String label,
        LocalDateTime closedAt,
        int activityCount,
        String farmName
) {}

