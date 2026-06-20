package com.planoverde.controller;

import com.planoverde.dto.*;
import com.planoverde.entity.Farm;
import com.planoverde.service.BatchService;
import com.planoverde.service.FarmService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/farms")
@RequiredArgsConstructor
public class FarmController {

    private final FarmService farmService;
    private final BatchService batchService;

    // ─── CRUD Fazenda ────────────────────────────────────────────────────────────

    /** POST /api/farms — Cadastra nova fazenda. */
    @PostMapping
    public ResponseEntity<Farm> createFarm(@Valid @RequestBody FarmRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(farmService.createFarm(request));
    }

    /**
     * GET /api/farms?producerId={id}
     * Lista todas as fazendas do produtor com contadores de atividades e lotes.
     * Usado no Dashboard.
     */
    @GetMapping
    public ResponseEntity<List<FarmResponse>> getFarms(
            @RequestParam Long producerId) {
        return ResponseEntity.ok(farmService.getFarmsByProducer(producerId));
    }

    /** GET /api/farms/{id} */
    @GetMapping("/{id}")
    public ResponseEntity<FarmResponse> getFarmById(@PathVariable Long id) {
        return ResponseEntity.ok(farmService.getFarmResponseById(id));
    }

    // ─── Histórico de Rastreabilidade ────────────────────────────────────────────

    /**
     * GET /api/farms/{farmId}/batches
     * Retorna todos os lotes fechados de uma propriedade.
     * Suporte a filtro por data: ?from=2026-01-01&to=2026-12-31
     */
    @GetMapping("/{farmId}/batches")
    public ResponseEntity<List<BatchSummaryResponse>> getBatchHistory(
            @PathVariable Long farmId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to) {

        LocalDateTime fromDt = from != null ? from.atStartOfDay()           : null;
        LocalDateTime toDt   = to   != null ? to.plusDays(1).atStartOfDay() : null;

        return ResponseEntity.ok(batchService.getBatchHistory(farmId, fromDt, toDt));
    }

    // ─── Jornada do Produto (auditoria interna) ──────────────────────────────────

    /**
     * GET /api/farms/{farmId}/journey
     * Consolida toda a linha do tempo de manejos (vinculados ou não a lotes).
     * Usado na tela "Jornada do Produto" para auditoria interna.
     */
    @GetMapping("/{farmId}/journey")
    public ResponseEntity<List<JourneyItemResponse>> getJourney(@PathVariable Long farmId) {
        return ResponseEntity.ok(batchService.getJourney(farmId));
    }
}
