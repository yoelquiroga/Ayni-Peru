package com.ayniperu.ayniperu.dto;

import lombok.Data;
import java.time.LocalDateTime;

@Data
public class InscripcionResponseDTO {
    private Long id;
    private LocalDateTime fechaInscripcion;
    private String estado;
    private Boolean asistio;
    private Integer calificacion;
    private String comentario;


    private Long voluntarioId;
    private String voluntarioNombre;

    private Long actividadId;
    private String actividadNombre;
}