package com.planoverde.dto;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

import java.util.List;

/** DTO enviado pelo front-end ao clicar em "Fechar Lote". */
public record CreateBatchRequest(
        @NotNull(message = "ID da fazenda é obrigatório")
        Long farmId,

        /** IDs dos LogActivity selecionados pelo produtor para compor o lote. */
        @NotEmpty(message = "Selecione ao menos uma atividade")
        List<Long> activityIds,

        /** Rótulo/nome opcional para o lote. Ex: "Colheita Maio 2026" */
        String label
) {}

