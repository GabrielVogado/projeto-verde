package com.planoverde.service;

import com.planoverde.dto.LogActivityRequest;
import com.planoverde.entity.Farm;
import com.planoverde.entity.LogActivity;
import com.planoverde.repository.FarmRepository;
import com.planoverde.repository.LogActivityRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class LogActivityService {

    private final LogActivityRepository logActivityRepository;
    private final FarmRepository farmRepository;

    /**
     * Registra um novo manejo. A data/hora é definida automaticamente
     * pelo @PrePersist da entidade via LocalDateTime.now().
     */
    @Transactional
    public LogActivity registerActivity(LogActivityRequest request) {
        Farm farm = farmRepository.findById(request.farmId())
                .orElseThrow(() -> new IllegalArgumentException("Fazenda não encontrada: " + request.farmId()));

        LogActivity activity = LogActivity.builder()
                .activityType(request.activityType())
                .description(request.description())
                .farm(farm)
                .build();
        // registeredAt é preenchido pelo @PrePersist antes do INSERT

        return logActivityRepository.save(activity);
    }

    @Transactional(readOnly = true)
    public List<LogActivity> getUnassignedActivities(Long farmId) {
        return logActivityRepository.findByFarmIdAndBatchIsNullOrderByRegisteredAtAsc(farmId);
    }

    @Transactional(readOnly = true)
    public List<LogActivity> getAllActivities(Long farmId) {
        return logActivityRepository.findByFarmIdOrderByRegisteredAtAsc(farmId);
    }
}

