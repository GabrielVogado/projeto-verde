package com.planoverde.dto;

import com.planoverde.entity.LogActivity.ActivityType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

/** DTO para registrar uma nova entrada no Diário de Manejo. */
public record LogActivityRequest(
        @NotNull(message = "Tipo de atividade é obrigatório")
        ActivityType activityType,

        @NotBlank(message = "Descrição é obrigatória")
        String description,

        @NotNull(message = "ID da fazenda é obrigatório")
        Long farmId
) {}

