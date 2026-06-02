package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * DTO para actualizar el perfil del voluntario.
 * Se usa tanto en VoluntarioController (perfil del voluntario) como en AdminController (edición por admin).
 * Los campos son opcionales para permitir updates parciales.
 */
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class VoluntarioUpdateDTO {
    // Campos del Usuario
    @Size(max = 50, message = "El nombre no puede tener más de 50 caracteres")
    private String nombre;

    @Size(max = 50, message = "El apellido no puede tener más de 50 caracteres")
    private String apellido;

    @Email(message = "El email debe ser válido")
    private String email;

    @Size(max = 15, message = "El teléfono no puede tener más de 15 caracteres")
    private String telefono;

    @Size(max = 200, message = "La dirección no puede tener más de 200 caracteres")
    private String direccion;

    // Campos del Voluntario
    @Pattern(regexp = "^\\d{8}$", message = "El DNI debe tener 8 dígitos")
    private String dni;

    @Size(max = 500, message = "Las habilidades no pueden tener más de 500 caracteres")
    private String habilidades;

    @Size(max = 500, message = "La experiencia no puede tener más de 500 caracteres")
    private String experiencia;

    private Boolean disponible;
}