package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.UsuarioUpdateDTO;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.service.UsuarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/perfil")
@PreAuthorize("hasRole('ADMIN')")
public class AdminPerfilController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private PasswordEncoder passwordEncoder;

    /**
     * Actualizar perfil del administrador
     */
    @PutMapping
    public ResponseEntity<Map<String, Object>> actualizarPerfil(@RequestBody UsuarioUpdateDTO updateDTO) {
        // Obtener el usuario autenticado
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        // Actualizar los datos
        if (updateDTO.getNombre() != null) {
            usuario.setNombre(updateDTO.getNombre());
        }
        if (updateDTO.getApellido() != null) {
            usuario.setApellido(updateDTO.getApellido());
        }
        if (updateDTO.getEmail() != null) {
            usuario.setEmail(updateDTO.getEmail());
        }
        if (updateDTO.getTelefono() != null) {
            usuario.setTelefono(updateDTO.getTelefono());
        }

        Usuario usuarioActualizado = usuarioService.guardarUsuario(usuario);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Perfil actualizado exitosamente");
        response.put("usuario", usuarioActualizado);

        return ResponseEntity.ok(response);
    }

    /**
     * Cambiar contraseña del administrador
     */
    @PostMapping("/cambiar-password")
    public ResponseEntity<Map<String, String>> cambiarPassword(@RequestBody Map<String, String> passwords) {
        // Obtener el usuario autenticado
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        String passwordActual = passwords.get("passwordActual");
        String passwordNueva = passwords.get("passwordNueva");

        // Verificar que la contraseña actual sea correcta
        if (!passwordEncoder.matches(passwordActual, usuario.getPassword())) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "La contraseña actual es incorrecta");
            return ResponseEntity.badRequest().body(error);
        }

        // Actualizar la contraseña
        usuario.setPassword(passwordEncoder.encode(passwordNueva));
        usuarioService.guardarUsuario(usuario);

        Map<String, String> response = new HashMap<>();
        response.put("message", "Contraseña actualizada exitosamente");

        return ResponseEntity.ok(response);
    }
}