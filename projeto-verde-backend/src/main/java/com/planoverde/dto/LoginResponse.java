package com.planoverde.dto;

/**
 * DTO devolvido apos um login bem-sucedido.
 * No MVP nao ha JWT ainda: o front guarda o producerId para usar nas chamadas.
 */
public record LoginResponse(
        Long producerId,
        String name,
        String email
) {}
