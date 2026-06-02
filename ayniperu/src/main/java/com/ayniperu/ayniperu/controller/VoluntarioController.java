package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.CambiarPasswordDTO;
import com.ayniperu.ayniperu.dto.VoluntarioPerfilDTO;
import com.ayniperu.ayniperu.dto.VoluntarioUpdateDTO;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.service.VoluntarioService;
import com.ayniperu.ayniperu.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/voluntario")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class VoluntarioController {

    @Autowired
    private VoluntarioService voluntarioService;

    @Autowired
    private UsuarioService usuarioService;

    @GetMapping("/perfil")
    public ResponseEntity<VoluntarioPerfilDTO> getPerfil() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);
        Voluntario voluntario = voluntarioService.getPerfil(usuario.getId());

        VoluntarioPerfilDTO perfilDTO = VoluntarioPerfilDTO.builder()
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

        return ResponseEntity.ok(perfilDTO);
    }

    @PutMapping("/perfil")
    public ResponseEntity<VoluntarioPerfilDTO> actualizarPerfil(@RequestBody VoluntarioUpdateDTO updateDTO) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);
        Voluntario voluntario = voluntarioService.actualizarPerfil(usuario.getId(), updateDTO);

        VoluntarioPerfilDTO perfilDTO = VoluntarioPerfilDTO.builder()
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

        return ResponseEntity.ok(perfilDTO);
    }

    @PutMapping("/cambiar-password")
    public ResponseEntity<?> cambiarPassword(@RequestBody CambiarPasswordDTO cambiarPasswordDTO) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        try {
            usuarioService.cambiarPassword(
                    usuario.getId(),
                    cambiarPasswordDTO.getPasswordActual(),
                    cambiarPasswordDTO.getPasswordNueva()
            );
            return ResponseEntity.ok().body(Map.of("message", "Contraseña actualizada exitosamente"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }
}