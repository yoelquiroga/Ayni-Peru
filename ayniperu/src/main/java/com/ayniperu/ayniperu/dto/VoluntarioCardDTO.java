package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO para mostrar un resumen de un voluntario (en listas o tarjetas).
 * Se usa en ActividadDetalleDTO para la lista de inscritos y en la gestión de usuarios del admin.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VoluntarioCardDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String dni;
    private String email;
    private String telefono;
    private String habilidades;
    private Boolean disponible;
    private LocalDateTime fechaRegistro;
}