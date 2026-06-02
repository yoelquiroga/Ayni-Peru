package com.ayniperu.ayniperu.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "actividades")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Actividad {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 100)
    private String nombre;

    @Column(length = 500)
    private String descripcion;

    @Column(nullable = false, length = 50)
    private String categoria; // Limpieza, Educación, etc.

    @Column(nullable = false)
    private LocalDate fecha;

    @Column(nullable = false)
    private LocalTime horaInicio;

    @Column(nullable = false)
    private LocalTime horaFin;

    @Column(nullable = false, length = 200)
    private String lugar;

    @Column(nullable = false, length = 255)
    private String imagenUrl; // Obligatorio

    @Column(nullable = false)
    private String estado = "PENDIENTE"; // PENDIENTE, EN_PROGRESO, COMPLETADA, CANCELADA

    private Integer cuposTotales;

    private Integer cuposDisponibles;

    @Column(name = "fecha_creacion", nullable = false)
    private java.time.LocalDateTime fechaCreacion = java.time.LocalDateTime.now();

    // Relación: Una actividad tiene muchas inscripciones (voluntarios)
    // La relación se gestiona desde la entidad Inscripcion
    @OneToMany(mappedBy = "actividad", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<Inscripcion> inscripciones = new ArrayList<>();
}