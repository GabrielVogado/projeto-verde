package com.planoverde.service;

import com.planoverde.dto.FarmRequest;
import com.planoverde.dto.FarmResponse;
import com.planoverde.entity.Farm;
import com.planoverde.entity.Producer;
import com.planoverde.repository.BatchRepository;
import com.planoverde.repository.FarmRepository;
import com.planoverde.repository.LogActivityRepository;
import com.planoverde.repository.ProducerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FarmService {

    private final FarmRepository farmRepository;
    private final ProducerRepository producerRepository;
    private final BatchRepository batchRepository;
    private final LogActivityRepository logActivityRepository;

    @Transactional
    public Farm createFarm(FarmRequest request) {
        Producer producer = producerRepository.findById(request.producerId())
                .orElseThrow(() -> new IllegalArgumentException("Produtor nao encontrado: " + request.producerId()));

        Farm farm = Farm.builder()
                .name(request.name())
                .location(request.location())
                .latitude(request.latitude())
                .longitude(request.longitude())
                .mainCrop(request.mainCrop())
                .photoUrl(request.photoUrl())
                .producer(producer)
                .build();

        return farmRepository.save(farm);
    }

    @Transactional(readOnly = true)
    public List<FarmResponse> getFarmsByProducer(Long producerId) {
        return farmRepository.findByProducerId(producerId).stream()
                .map(this::toResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public FarmResponse getFarmResponseById(Long id) {
        Farm farm = getFarmById(id);
        return toResponse(farm);
    }

    @Transactional(readOnly = true)
    public Farm getFarmById(Long id) {
        return farmRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Fazenda nao encontrada: " + id));
    }

    private FarmResponse toResponse(Farm f) {
        long totalActivities = logActivityRepository.countByFarmId(f.getId());
        long totalBatches    = batchRepository.countByFarmId(f.getId());
        return new FarmResponse(
                f.getId(), f.getName(), f.getLocation(),
                f.getLatitude(), f.getLongitude(), f.getMainCrop(), f.getPhotoUrl(),
                totalActivities, totalBatches
        );
    }
}
