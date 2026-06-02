package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.LoginRequestDTO;
import com.ayniperu.ayniperu.dto.AuthResponseDTO;
import com.ayniperu.ayniperu.dto.UsuarioRegistroDTO;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.service.UsuarioService;
import com.ayniperu.ayniperu.security.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private JwtUtil jwtUtil;

    /**
     * Endpoint para registrar un nuevo voluntario.
     * Se usa en el formulario de registro.
     */
    @PostMapping("/register")
    public ResponseEntity<AuthResponseDTO> register(@RequestBody UsuarioRegistroDTO registroDTO) {
        // Registra al usuario y obtiene la entidad.
        Usuario usuario = usuarioService.registrarVoluntario(registroDTO);

        // Genera un token JWT.
        String token = jwtUtil.generateToken(usuario.getUsername());

        // Crea el DTO de respuesta.
        AuthResponseDTO responseDTO = AuthResponseDTO.builder()
                .token(token)
                .username(usuario.getUsername())
                .rol(usuario.getRol())
                .build();

        return ResponseEntity.ok(responseDTO);
    }

    /**
     * Endpoint para autenticar a un usuario y devolver un token JWT.
     * Se usa en el login.
     */
    @PostMapping("/login")
    public ResponseEntity<AuthResponseDTO> login(@RequestBody LoginRequestDTO loginDTO) {
        // Autentica al usuario y genera un token.
        return ResponseEntity.ok(usuarioService.login(loginDTO));
    }
}