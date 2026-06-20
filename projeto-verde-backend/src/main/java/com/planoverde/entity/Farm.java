package com.planoverde.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 * Representa uma propriedade rural (fazenda/sítio) do produtor.
 */
@Entity
@Table(name = "farms")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
@JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
public class Farm {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** Nome da fazenda. Ex: "Sítio Bela Vista" */
    @Column(nullable = false)
    private String name;

    /** Endereço ou localização descritiva. */
    private String location;

    /** Latitude capturada via GPS no celular. */
    @Column(precision = 10, scale = 7)
    private BigDecimal latitude;

    /** Longitude capturada via GPS no celular. */
    @Column(precision = 10, scale = 7)
    private BigDecimal longitude;

    /** Cultura principal cultivada. Ex: "Café Especial Catuaí" */
    @Column(nullable = false)
    private String mainCrop;

    /** URL de foto da propriedade (opcional). */
    private String photoUrl;

    @JsonIgnoreProperties({"farms", "passwordHash"})
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "producer_id", nullable = false)
    private Producer producer;

    @JsonIgnore
    @OneToMany(mappedBy = "farm", cascade = CascadeType.ALL, orphanRemoval = true)
    @Builder.Default
    private List<LogActivity> activities = new ArrayList<>();
}

