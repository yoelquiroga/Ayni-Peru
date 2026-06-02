package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class ActividadUpdateDTO {

    @Size(max = 100, message = "El nombre no puede tener más de 100 caracteres")
    private String nombre;

    @Size(max = 500, message = "La descripción no puede tener más de 500 caracteres")
    private String descripcion;

    @Size(max = 50, message = "La categoría no puede tener más de 50 caracteres")
    private String categoria;

    private LocalDate fecha;

    private LocalTime horaInicio;

    private LocalTime horaFin;

    @Size(max = 200, message = "El lugar no puede tener más de 200 caracteres")
    private String lugar;

    private String imagenUrl;

    private String estado;

    @Min(value = 1, message = "Los cupos totales deben ser al menos 1")
    private Integer cuposTotales;

    private Integer cuposDisponibles;
}