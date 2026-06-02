package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO para el registro de un nuevo voluntario.
 * Se usa en AuthController para recibir los datos del formulario de registro.
 */
@Data
public class UsuarioRegistroDTO {
    @NotBlank(message = "El username es obligatorio")
    @Size(max = 50, message = "El username no puede tener más de 50 caracteres")
    private String username;

    @NotBlank(message = "La contraseña es obligatoria")
    @Size(max = 100, message = "La contraseña no puede tener más de 100 caracteres")
    private String password;

    @NotBlank(message = "El nombre es obligatorio")
    private String nombre;

    @NotBlank(message = "El apellido es obligatorio")
    private String apellido;

    @NotBlank(message = "El email es obligatorio")
    @Email(message = "El email debe ser válido")
    private String email;

    @Size(max = 15, message = "El teléfono no puede tener más de 15 caracteres")
    private String telefono;

    @Size(max = 200, message = "La dirección no puede tener más de 200 caracteres")
    private String direccion;

    @NotBlank(message = "El DNI es obligatorio")
    @Size(max = 8, message = "El DNI debe tener exactamente 8 caracteres")
    private String dni;
}