package com.planoverde.repository;

import com.planoverde.entity.LogActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface LogActivityRepository extends JpaRepository<LogActivity, Long> {

    /** Retorna todas as atividades de uma fazenda, em ordem cronológica. */
    List<LogActivity> findByFarmIdOrderByRegisteredAtAsc(Long farmId);

    /** Retorna atividades ainda não vinculadas a nenhum lote. */
    List<LogActivity> findByFarmIdAndBatchIsNullOrderByRegisteredAtAsc(Long farmId);

    long countByFarmId(Long farmId);
}

