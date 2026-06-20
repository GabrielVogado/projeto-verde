package com.planoverde.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

/**
 * Registro de uma atividade de manejo no Diário de Manejo.
 * Exemplos: Plantio, Aplicação de Insumo, Colheita.
 */
@Entity
@Table(name = "log_activities")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class LogActivity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Tipo da ação realizada. */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ActivityType activityType;

    /** Descrição livre do que foi feito. */
    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    /**
     * Data/hora registrada automaticamente pelo servidor no momento do salvamento.
     * O produtor NÃO precisa preencher este campo.
     */
    @Column(nullable = false, updatable = false)
    private LocalDateTime registeredAt;

    @JsonIgnoreProperties({"activities", "producer"})
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "farm_id", nullable = false)
    private Farm farm;

    @JsonIgnore
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "batch_id")
    private Batch batch;

    /** Garante que a data/hora seja preenchida automaticamente antes de persistir. */
    @PrePersist
    public void prePersist() {
        this.registeredAt = LocalDateTime.now();
    }

    /** Enum dos tipos de ação disponíveis no combobox do Diário. */
    public enum ActivityType {
        PLANTIO,
        INSUMO,
        COLHEITA
    }
}

