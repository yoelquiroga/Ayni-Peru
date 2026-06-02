package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.LoginRequestDTO;
import com.ayniperu.ayniperu.dto.AuthResponseDTO;
import com.ayniperu.ayniperu.dto.UsuarioRegistroDTO;
import com.ayniperu.ayniperu.model.Usuario;

public interface UsuarioService {

    /**
     * Registra un nuevo voluntario en el sistema.
     * Se usa en el AuthController al registrarse un nuevo usuario.
     */
    Usuario registrarVoluntario(UsuarioRegistroDTO registroDTO);

    /**
     * Autentica a un usuario y genera un token JWT.
     * Se usa en el AuthController para el login.
     */
    AuthResponseDTO login(LoginRequestDTO loginDTO);

    /**
     * Obtiene un usuario por su username.
     * Se usa en la configuración de Spring Security (UserDetails).
     */
    Usuario findByUsername(String username);
    Usuario guardarUsuario(Usuario usuario);

    /**
     * Cambia la contraseña de un usuario.
     * Verifica que la contraseña actual sea correcta antes de cambiarla.
     */
    void cambiarPassword(Long usuarioId, String passwordActual, String passwordNueva);
}