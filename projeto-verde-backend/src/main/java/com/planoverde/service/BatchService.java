package com.planoverde.service;

import com.planoverde.dto.*;
import com.planoverde.entity.Batch;
import com.planoverde.entity.Farm;
import com.planoverde.entity.LogActivity;
import com.planoverde.repository.BatchRepository;
import com.planoverde.repository.FarmRepository;
import com.planoverde.repository.LogActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BatchService {

    private final BatchRepository batchRepository;
    private final FarmRepository farmRepository;
    private final LogActivityRepository logActivityRepository;

    // ─── Fechar Lote ────────────────────────────────────────────────────────────

    @Transactional
    public BatchResponse closeBatch(CreateBatchRequest request) {
        Farm farm = farmRepository.findById(request.farmId())
                .orElseThrow(() -> new IllegalArgumentException("Fazenda nao encontrada: " + request.farmId()));

        List<LogActivity> activities = logActivityRepository.findAllById(request.activityIds());
        if (activities.size() != request.activityIds().size()) {
            throw new IllegalArgumentException("Uma ou mais atividades nao foram encontradas.");
        }

        Batch batch = Batch.builder()
                .label(request.label())
                .farm(farm)
                .activities(activities)
                .build();

        Batch saved = batchRepository.save(batch);
        activities.forEach(a -> a.setBatch(saved));
        logActivityRepository.saveAll(activities);

        return toResponse(saved);
    }

    // ─── Portal Público ──────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public BatchResponse getByPublicId(UUID publicId) {
        Batch batch = batchRepository.findByPublicId(publicId)
                .orElseThrow(() -> new IllegalArgumentException("Lote nao encontrado: " + publicId));
        return toResponse(batch);
    }

    // ─── Histórico de Rastreabilidade ────────────────────────────────────────────

    @Transactional(readOnly = true)
    public List<BatchSummaryResponse> getBatchHistory(Long farmId,
                                                       LocalDateTime from,
                                                       LocalDateTime to) {
        List<Batch> batches = (from != null && to != null)
                ? batchRepository.findByFarmIdAndClosedAtBetweenOrderByClosedAtDesc(farmId, from, to)
                : batchRepository.findByFarmIdOrderByClosedAtDesc(farmId);

        return batches.stream().map(this::toSummary).toList();
    }

    // ─── Jornada do Produto (auditoria interna) ──────────────────────────────────

    @Transactional(readOnly = true)
    public List<JourneyItemResponse> getJourney(Long farmId) {
        return logActivityRepository
                .findByFarmIdOrderByRegisteredAtAsc(farmId)
                .stream()
                .map(this::toJourneyItem)
                .toList();
    }

    // ─── Mapeamentos ────────────────────────────────────────────────────────────

    private BatchSummaryResponse toSummary(Batch b) {
        return new BatchSummaryResponse(
                b.getId(),
                b.getPublicId(),
                b.getLabel(),
                b.getClosedAt(),
                b.getActivities().size(),
                b.getFarm().getName()
        );
    }

    public BatchResponse toResponse(Batch batch) {
        Farm farm = batch.getFarm();

        BatchResponse.FarmSummary farmSummary = new BatchResponse.FarmSummary(
                farm.getName(), farm.getLocation(), farm.getMainCrop(), farm.getPhotoUrl()
        );

        List<LogActivityResponse> activityResponses = batch.getActivities().stream()
                .sorted((a, b) -> a.getRegisteredAt().compareTo(b.getRegisteredAt()))
                .map(this::toActivityResponse)
                .toList();

        return new BatchResponse(
                batch.getId(), batch.getPublicId(), batch.getLabel(),
                batch.getClosedAt(), farmSummary, activityResponses
        );
    }

    private LogActivityResponse toActivityResponse(LogActivity activity) {
        String label = switch (activity.getActivityType()) {
            case PLANTIO  -> "Plantio";
            case INSUMO   -> "Aplicacao de Insumo";
            case COLHEITA -> "Colheita";
        };
        return new LogActivityResponse(
                activity.getId(), activity.getActivityType(), label,
                activity.getDescription(), activity.getRegisteredAt()
        );
    }

    private JourneyItemResponse toJourneyItem(LogActivity a) {
        String label = switch (a.getActivityType()) {
            case PLANTIO  -> "Plantio";
            case INSUMO   -> "Aplicacao de Insumo";
            case COLHEITA -> "Colheita";
        };
        Batch batch = a.getBatch();
        return new JourneyItemResponse(
                a.getId(), a.getActivityType(), label,
                a.getDescription(), a.getRegisteredAt(),
                batch != null ? batch.getId()       : null,
                batch != null ? batch.getPublicId() : null,
                batch != null ? batch.getLabel()    : null,
                batch != null
        );
    }
}
