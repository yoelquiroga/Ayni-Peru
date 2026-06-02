package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * DTO para recibir feedback y calificación de un voluntario sobre una actividad.
 * Se usa en InscripcionController.
 */
@Data
public class InscripcionFeedbackDTO {
    @NotNull(message = "La calificación es obligatoria")
    @Min(value = 1, message = "La calificación debe ser entre 1 y 5")
    @Max(value = 5, message = "La calificación debe ser entre 1 y 5")
    private Integer calificacion;

    private String comentario;
}