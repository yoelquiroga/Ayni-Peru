package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.InscripcionFeedbackDTO;
import com.ayniperu.ayniperu.dto.InscripcionResponseDTO;
import com.ayniperu.ayniperu.model.Inscripcion;

import java.util.List;

public interface InscripcionService {

    Inscripcion inscribirse(Long usuarioId, Long actividadId);

    Inscripcion dejarFeedback(Long inscripcionId, InscripcionFeedbackDTO feedbackDTO);

    InscripcionResponseDTO convertirADTO(Inscripcion inscripcion);

    List<Inscripcion> obtenerInscripcionesPorVoluntario(Long usuarioId);

    // NUEVO: Verificar si un usuario ya está inscrito
    boolean estaInscrito(Long usuarioId, Long actividadId);
}