package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * DTO para mostrar actividades en la landing y en "Mis Actividades".
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActividadResumenDTO {
    private Long id;
    private String nombre;
    private LocalDate fecha;
    private String lugar;
    private String categoria;
    private String estado;
    private String imagenUrl;
    private Integer cuposTotales;
    private Integer cuposDisponibles;
}