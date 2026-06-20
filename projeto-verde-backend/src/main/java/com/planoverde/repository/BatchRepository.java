package com.planoverde.repository;

import com.planoverde.entity.Batch;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface BatchRepository extends JpaRepository<Batch, Long> {

    /** Busca o lote pelo UUID público — usado no portal do consumidor/fiscal. */
    Optional<Batch> findByPublicId(UUID publicId);

    /** Lista todos os lotes de uma fazenda, do mais recente ao mais antigo. */
    List<Batch> findByFarmIdOrderByClosedAtDesc(Long farmId);

    /** Lista lotes de uma fazenda dentro de um intervalo de datas. */
    List<Batch> findByFarmIdAndClosedAtBetweenOrderByClosedAtDesc(
            Long farmId, LocalDateTime from, LocalDateTime to);

    long countByFarmId(Long farmId);
}

