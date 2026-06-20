package com.planoverde.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

/**
 * Representa um lote fechado pelo produtor.
 * O UUID gerado é a chave pública de rastreabilidade impressa no QR Code.
 */
@Entity
@Table(name = "batches")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Batch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * UUID público e único do lote — é o dado encodado no QR Code.
     * Gerado automaticamente em {@link #prePersist()}.
     */
    @Column(nullable = false, unique = true, updatable = false)
    private UUID publicId;

    /** Data/hora em que o lote foi fechado. */
    @Column(nullable = false, updatable = false)
    private LocalDateTime closedAt;

    /** Descrição/nome opcional dado ao lote pelo produtor. */
    private String label;

    /** Fazenda de origem do lote. */
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "farm_id", nullable = false)
    private Farm farm;

    /** Atividades de manejo que compõem a rastreabilidade deste lote. */
    @OneToMany(mappedBy = "batch", cascade = CascadeType.MERGE)
    @Builder.Default
    private List<LogActivity> activities = new ArrayList<>();

    @PrePersist
    public void prePersist() {
        this.publicId = UUID.randomUUID();
        this.closedAt = LocalDateTime.now();
    }
}

