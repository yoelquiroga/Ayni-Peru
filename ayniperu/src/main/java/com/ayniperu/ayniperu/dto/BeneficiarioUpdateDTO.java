package com.ayniperu.ayniperu.dto;

import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BeneficiarioUpdateDTO {

    @Size(max = 50, message = "El nombre no puede tener más de 50 caracteres")
    private String nombre;

    @Size(max = 50, message = "El apellido no puede tener más de 50 caracteres")
    private String apellido;

    @Pattern(regexp = "^\\d{8}$", message = "El DNI debe tener 8 dígitos")
    private String dni;

    @Size(max = 15, message = "El teléfono no puede tener más de 15 caracteres")
    private String telefono;

    @Size(max = 200, message = "La dirección no puede tener más de 200 caracteres")
    private String direccion;

    @Size(max = 200, message = "Las necesidades no pueden tener más de 200 caracteres")
    private String necesidades;

    @Size(max = 1000, message = "El motivo no puede tener más de 1000 caracteres")
    private String motivo;

    private String imagenUrl;

    private Boolean atendido;
}