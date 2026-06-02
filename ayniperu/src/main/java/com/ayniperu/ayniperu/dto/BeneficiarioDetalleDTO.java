package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

/**
 * DTO para mostrar el detalle de un beneficiario (con lista de donantes).
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BeneficiarioDetalleDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String dni;
    private String telefono;
    private String necesidades;
    private String direccion;
    private String motivo;
    private String imagenUrl;
    private Boolean atendido;
    private LocalDateTime fechaRegistro;
    private List<String> donantes;
}