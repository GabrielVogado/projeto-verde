package com.planoverde.controller;

import com.planoverde.dto.LogActivityRequest;
import com.planoverde.entity.LogActivity;
import com.planoverde.service.LogActivityService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activities")
@RequiredArgsConstructor
public class LogActivityController {

    private final LogActivityService logActivityService;

    /**
     * POST /api/activities — Registra uma nova ação no Diário de Manejo.
     * A data/hora é definida automaticamente pelo servidor.
     */
    @PostMapping
    public ResponseEntity<LogActivity> registerActivity(@Valid @RequestBody LogActivityRequest request) {
        LogActivity activity = logActivityService.registerActivity(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(activity);
    }

    /**
     * GET /api/activities/farm/{farmId}/unassigned
     * Lista as atividades ainda não vinculadas a um lote (usadas na tela "Fechar Lote").
     */
    @GetMapping("/farm/{farmId}/unassigned")
    public ResponseEntity<List<LogActivity>> getUnassigned(@PathVariable Long farmId) {
        return ResponseEntity.ok(logActivityService.getUnassignedActivities(farmId));
    }

    /**
     * GET /api/activities/farm/{farmId}
     * Lista todas as atividades da fazenda em ordem cronológica.
     */
    @GetMapping("/farm/{farmId}")
    public ResponseEntity<List<LogActivity>> getAllByFarm(@PathVariable Long farmId) {
        return ResponseEntity.ok(logActivityService.getAllActivities(farmId));
    }
}

