package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;

/**
 * DTO para mostrar el detalle de una actividad (con lista de inscritos).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActividadDetalleDTO {
    private Long id;
    private String nombre;
    private String descripcion;
    private String categoria;
    private LocalDate fecha;
    private LocalTime horaInicio;
    private LocalTime horaFin;
    private String lugar;
    private String imagenUrl;
    private String estado;
    private Integer cuposTotales;
    private Integer cuposDisponibles;
    private List<VoluntarioCardDTO> inscritos;
}