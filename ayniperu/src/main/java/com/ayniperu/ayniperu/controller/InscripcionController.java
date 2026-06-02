package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.InscripcionFeedbackDTO;
import com.ayniperu.ayniperu.dto.InscripcionResponseDTO;
import com.ayniperu.ayniperu.model.Inscripcion;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.service.InscripcionService;
import com.ayniperu.ayniperu.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/inscripciones")
public class InscripcionController {

    @Autowired
    private InscripcionService inscripcionService;

    @Autowired
    private UsuarioService usuarioService;

    @PostMapping("/inscribirse")
    public ResponseEntity<InscripcionResponseDTO> inscribirse(@RequestParam Long actividadId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        Inscripcion inscripcion = inscripcionService.inscribirse(usuario.getId(), actividadId);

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

        return ResponseEntity.ok(dto);
    }

    @GetMapping("/mis-inscripciones")
    public ResponseEntity<List<InscripcionResponseDTO>> obtenerMisInscripciones() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        List<Inscripcion> inscripciones = inscripcionService.obtenerInscripcionesPorVoluntario(usuario.getId());
        List<InscripcionResponseDTO> dtos = inscripciones.stream()
                .map(inscripcionService::convertirADTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    @GetMapping("/verificar-inscripcion")
    public ResponseEntity<Boolean> verificarInscripcion(@RequestParam Long actividadId) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        boolean inscrito = inscripcionService.estaInscrito(usuario.getId(), actividadId);
        return ResponseEntity.ok(inscrito);
    }

    @PutMapping("/{id}/feedback")
    public ResponseEntity<InscripcionResponseDTO> dejarFeedback(
            @PathVariable Long id,
            @RequestBody InscripcionFeedbackDTO feedbackDTO) {

        Inscripcion inscripcion = inscripcionService.dejarFeedback(id, feedbackDTO);
        return ResponseEntity.ok(inscripcionService.convertirADTO(inscripcion));
    }
}