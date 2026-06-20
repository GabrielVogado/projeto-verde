package com.planoverde.controller;

import com.planoverde.dto.BatchResponse;
import com.planoverde.dto.CreateBatchRequest;
import com.planoverde.service.BatchService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/batches")
@RequiredArgsConstructor
public class BatchController {

    private final BatchService batchService;

    /**
     * POST /api/batches
     * Fecha um lote e gera o UUID público + QR Code.
     * Chamado pelo produtor ao clicar em "Fechar e Gerar Rastreabilidade".
     */
    @PostMapping
    public ResponseEntity<BatchResponse> closeBatch(@Valid @RequestBody CreateBatchRequest request) {
        BatchResponse response = batchService.closeBatch(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    /**
     * GET /api/batches/public/{publicId}
     * Endpoint PÚBLICO — acessado ao escanear o QR Code.
     * Não exige autenticação. Retorna o dossiê completo de certificação.
     */
    @GetMapping("/public/{publicId}")
    public ResponseEntity<BatchResponse> getPublicBatch(@PathVariable UUID publicId) {
        BatchResponse response = batchService.getByPublicId(publicId);
        return ResponseEntity.ok(response);
    }
}

