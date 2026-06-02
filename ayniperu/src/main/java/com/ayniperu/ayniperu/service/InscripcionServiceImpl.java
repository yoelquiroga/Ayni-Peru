package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.InscripcionFeedbackDTO;
import com.ayniperu.ayniperu.dto.InscripcionResponseDTO;
import com.ayniperu.ayniperu.model.Inscripcion;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.model.Actividad;
import com.ayniperu.ayniperu.repository.InscripcionRepository;
import com.ayniperu.ayniperu.repository.VoluntarioRepository;
import com.ayniperu.ayniperu.repository.ActividadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Arrays;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InscripcionServiceImpl implements InscripcionService {

    private final InscripcionRepository inscripcionRepository;
    private final VoluntarioRepository voluntarioRepository;
    private final ActividadRepository actividadRepository;

    @Override
    @Transactional
    public Inscripcion inscribirse(Long usuarioId, Long actividadId) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuarioId);
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado");
        }

        Actividad actividad = actividadRepository.findById(actividadId)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        List<String> estadosActivos = Arrays.asList("PENDIENTE", "EN_PROGRESO");
        if (!estadosActivos.contains(actividad.getEstado())) {
            throw new RuntimeException("No se puede inscribir en una actividad " + actividad.getEstado());
        }

        if (inscripcionRepository.existsByVoluntarioAndActividad(voluntario, actividad)) {
            throw new RuntimeException("Ya estás inscrito en esta actividad");
        }

        Inscripcion inscripcion = Inscripcion.builder()
                .voluntario(voluntario)
                .actividad(actividad)
                .estado("INSCRITO")
                .asistio(false)
                .build();

        return inscripcionRepository.save(inscripcion);
    }

    @Override
    @Transactional
    public Inscripcion dejarFeedback(Long inscripcionId, InscripcionFeedbackDTO feedbackDTO) {
        Inscripcion inscripcion = inscripcionRepository.findById(inscripcionId)
                .orElseThrow(() -> new RuntimeException("Inscripción no encontrada"));

        if (!inscripcion.getAsistio()) {
            throw new RuntimeException("Debes haber asistido para dejar feedback");
        }

        if (!"COMPLETADA".equals(inscripcion.getActividad().getEstado())) {
            throw new RuntimeException("No puedes dejar feedback porque la actividad no está completada");
        }

        inscripcion.setCalificacion(feedbackDTO.getCalificacion());
        inscripcion.setComentario(feedbackDTO.getComentario());
        return inscripcionRepository.save(inscripcion);
    }

    @Override
    public InscripcionResponseDTO convertirADTO(Inscripcion inscripcion) {
        InscripcionResponseDTO dto = new InscripcionResponseDTO();
        dto.setId(inscripcion.getId());
        dto.setFechaInscripcion(inscripcion.getFechaInscripcion());
        dto.setEstado(inscripcion.getEstado());
        dto.setAsistio(inscripcion.getAsistio());
        dto.setCalificacion(inscripcion.getCalificacion());
        dto.setComentario(inscripcion.getComentario());

        dto.setVoluntarioId(inscripcion.getVoluntario().getId());
        dto.setVoluntarioNombre(
                inscripcion.getVoluntario().getUsuario().getNombre() + " " +
                        inscripcion.getVoluntario().getUsuario().getApellido()
        );

        dto.setActividadId(inscripcion.getActividad().getId());
        dto.setActividadNombre(inscripcion.getActividad().getNombre());

        return dto;
    }

    @Override
    public List<Inscripcion> obtenerInscripcionesPorVoluntario(Long usuarioId) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuarioId);
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado");
        }
        return inscripcionRepository.findByVoluntario(voluntario);
    }

    @Override
    public boolean estaInscrito(Long usuarioId, Long actividadId) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuarioId);
        if (voluntario == null) {
            return false;
        }

        Actividad actividad = actividadRepository.findById(actividadId)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        return inscripcionRepository.existsByVoluntarioAndActividad(voluntario, actividad);
    }
}