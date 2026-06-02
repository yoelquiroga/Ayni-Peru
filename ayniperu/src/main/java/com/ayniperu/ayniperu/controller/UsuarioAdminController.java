package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.VoluntarioCardDTO;
import com.ayniperu.ayniperu.dto.VoluntarioPerfilDTO;
import com.ayniperu.ayniperu.dto.VoluntarioUpdateDTO;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.service.VoluntarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/admin/usuarios")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class UsuarioAdminController {

    @Autowired
    private VoluntarioService voluntarioService;

    /**
     * Lista todos los voluntarios (usuarios con rol VOLUNTARIO).
     */
    @GetMapping
    public ResponseEntity<List<VoluntarioCardDTO>> listarVoluntarios() {
        List<Voluntario> voluntarios = voluntarioService.listarTodosVoluntarios();

        List<VoluntarioCardDTO> dtos = voluntarios.stream()
                .map(voluntario -> {
                    return VoluntarioCardDTO.builder()
                            .id(voluntario.getId())
                            .nombre(voluntario.getUsuario().getNombre())
                            .apellido(voluntario.getUsuario().getApellido())
                            .dni(voluntario.getDni())
                            .email(voluntario.getUsuario().getEmail())
                            .telefono(voluntario.getUsuario().getTelefono())
                            .habilidades(voluntario.getHabilidades())
                            .disponible(voluntario.getDisponible())
                            .fechaRegistro(voluntario.getFechaRegistro())
                            .build();
                })
                .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }

    /**
     * Obtiene los detalles de un voluntario específico.
     */
    @GetMapping("/{id}")
    public ResponseEntity<VoluntarioPerfilDTO> obtenerVoluntario(@PathVariable Long id) {
        Voluntario voluntario = voluntarioService.obtenerVoluntarioPorId(id);

        VoluntarioPerfilDTO dto = VoluntarioPerfilDTO.builder()
                .id(voluntario.getId())
                .nombre(voluntario.getUsuario().getNombre())
                .apellido(voluntario.getUsuario().getApellido())
                .dni(voluntario.getDni())
                .email(voluntario.getUsuario().getEmail())
                .telefono(voluntario.getUsuario().getTelefono())
                .direccion(voluntario.getUsuario().getDireccion())
                .habilidades(voluntario.getHabilidades())
                .experiencia(voluntario.getExperiencia())
                .disponible(voluntario.getDisponible())
                .fechaRegistro(voluntario.getFechaRegistro())
                .build();

        return ResponseEntity.ok(dto);
    }

    /**
     * Actualiza los datos de un voluntario.
     */
    @PutMapping("/{id}")
    public ResponseEntity<VoluntarioPerfilDTO> actualizarVoluntario(
            @PathVariable Long id,
            @RequestBody VoluntarioUpdateDTO updateDTO) {

        Voluntario voluntario = voluntarioService.actualizarVoluntarioPorAdmin(id, updateDTO);

        VoluntarioPerfilDTO dto = VoluntarioPerfilDTO.builder()
                .id(voluntario.getId())
                .nombre(voluntario.getUsuario().getNombre())
                .apellido(voluntario.getUsuario().getApellido())
                .dni(voluntario.getDni())
                .email(voluntario.getUsuario().getEmail())
                .telefono(voluntario.getUsuario().getTelefono())
                .direccion(voluntario.getUsuario().getDireccion())
                .habilidades(voluntario.getHabilidades())
                .experiencia(voluntario.getExperiencia())
                .disponible(voluntario.getDisponible())
                .fechaRegistro(voluntario.getFechaRegistro())
                .build();

        return ResponseEntity.ok(dto);
    }

    /**
     * Cambia la disponibilidad de un voluntario (activar/desactivar).
     * ENDPOINT CORREGIDO CON CORS
     */
    @PatchMapping("/{id}/disponibilidad")
    public ResponseEntity<Map<String, Object>> toggleDisponibilidad(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> request) {

        try {
            Boolean disponible = request.get("disponible");
            if (disponible == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "El campo 'disponible' es requerido"));
            }

            voluntarioService.cambiarDisponibilidad(id, disponible);

            return ResponseEntity.ok(Map.of(
                    "message", "Disponibilidad actualizada correctamente",
                    "disponible", disponible
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }
}