package com.ayniperu.ayniperu.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class DonacionResponseDTO {
    private Long id;
    private String tipo;
    private Double cantidad;
    private String unidad;
    private String descripcion;
    private String metodoPago;
    private LocalDateTime fechaDonacion;

    // Datos del voluntario (plano)
    private Long voluntarioId;
    private String voluntarioNombre;

    // Datos del beneficiario (plano)
    private Long beneficiarioId;
    private String beneficiarioNombre;
}