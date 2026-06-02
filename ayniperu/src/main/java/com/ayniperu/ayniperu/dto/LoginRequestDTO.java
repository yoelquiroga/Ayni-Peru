package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

/**
 * DTO para el request de login.
 * Se usa en AuthController para recibir las credenciales.
 */
@Data
public class LoginRequestDTO {
    @NotBlank(message = "El username es obligatorio")
    private String username;

    @NotBlank(message = "La contraseña es obligatoria")
    private String password;
}