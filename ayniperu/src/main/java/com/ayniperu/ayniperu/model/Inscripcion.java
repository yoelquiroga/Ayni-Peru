package com.ayniperu.ayniperu.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "inscripciones", uniqueConstraints = @UniqueConstraint(columnNames = {"voluntario_id", "actividad_id"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Inscripcion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "fecha_inscripcion", nullable = false)
    private LocalDateTime fechaInscripcion = LocalDateTime.now();

    @Column(nullable = false, length = 20)
    private String estado = "INSCRITO"; // INSCRITO, COMPLETADO

    @Column(nullable = false)
    private Boolean asistio = false;

    private Integer calificacion; // 1 a 5


    @Lob
    @Column(name = "comentario", columnDefinition = "TEXT")
    private String comentario;

    // Relación N:1 con Voluntario
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "voluntario_id", nullable = false)
    private Voluntario voluntario;

    // Relación N:1 con Actividad
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "actividad_id", nullable = false)
    private Actividad actividad;
}