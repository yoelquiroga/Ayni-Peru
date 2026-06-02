package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

/**
 * DTO para mostrar beneficiarios en tarjetas y listas.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BeneficiarioCardDTO {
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
}