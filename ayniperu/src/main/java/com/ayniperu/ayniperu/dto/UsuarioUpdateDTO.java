package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Size;
import lombok.Data;

/**
 * DTO para actualizar los datos básicos del usuario (nombre, apellido, email, teléfono).
 * Se usa en VoluntarioController si el voluntario quiere cambiar su información personal.
 */
@Data
public class UsuarioUpdateDTO {
    @Size(max = 50, message = "El nombre no puede tener más de 50 caracteres")
    private String nombre;

    @Size(max = 50, message = "El apellido no puede tener más de 50 caracteres")
    private String apellido;

    @Email(message = "El email debe ser válido")
    private String email;

    @Size(max = 15, message = "El teléfono no puede tener más de 15 caracteres")
    private String telefono;
}