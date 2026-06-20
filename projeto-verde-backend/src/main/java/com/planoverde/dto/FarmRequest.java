package com.planoverde.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.math.BigDecimal;

/** DTO para cadastrar ou atualizar uma fazenda. */
public record FarmRequest(
        @NotBlank(message = "Nome da fazenda é obrigatório")
        String name,

        String location,

        BigDecimal latitude,
        BigDecimal longitude,

        @NotBlank(message = "Cultura principal é obrigatória")
        String mainCrop,

        String photoUrl,

        @NotNull(message = "ID do produtor é obrigatório")
        Long producerId
) {}

