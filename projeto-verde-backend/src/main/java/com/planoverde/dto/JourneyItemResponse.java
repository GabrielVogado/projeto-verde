package com.planoverde.dto;

import com.planoverde.entity.LogActivity.ActivityType;

import java.time.LocalDateTime;
import java.util.UUID;

/**
 * Item da Jornada do Produto — usado tanto para auditoria interna
 * quanto para a timeline pública.
 */
public record JourneyItemResponse(
        Long id,
        ActivityType activityType,
        String activityTypeLabel,
        String description,
        LocalDateTime registeredAt,

        /** null quando ainda não está vinculado a um lote */
        Long batchId,
        UUID batchPublicId,
        String batchLabel,

        /** true = manejo já faz parte de um lote fechado */
        boolean linked
) {}

