package com.ayniperu.ayniperu.dto;

import lombok.Builder;
import lombok.Data;

/**
 * DTO para la respuesta de autenticación (contiene el JWT).
 * Se usa en AuthController como respuesta del login.
 */
@Data
@Builder
public class AuthResponseDTO {
    private String token;
    private String username;
    private String rol;
}