package com.ayniperu.ayniperu.dto;

import lombok.Builder;
import lombok.Data;

import java.time.LocalDateTime;

/**
 * DTO para mostrar el perfil del voluntario.
 * Se usa en VoluntarioController para devolver el perfil.
 */
@Data
@Builder
public class VoluntarioPerfilDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private String dni;
    private String email;
    private String telefono;
    private String direccion;
    private String habilidades;
    private String experiencia;
    private Boolean disponible;
    private LocalDateTime fechaRegistro;
}