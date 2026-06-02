package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * DTO para registrar una donación (por parte del VOLUNTARIO).
 * Se usa en DonacionController.
 */
@Data
public class DonacionCreateDTO {
    @NotBlank
    private String tipo;
    @NotNull
    private Double cantidad;
    @NotBlank
    private String unidad;
    private String descripcion;
    private String metodoPago; // Solo si tipo = 'Dinero'
    @NotNull
    private Long beneficiarioId;
}