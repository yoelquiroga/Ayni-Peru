package com.ayniperu.ayniperu.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;

import java.time.LocalDateTime;

@Entity
@Table(name = "voluntarios")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Voluntario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, unique = true, length = 8)
    private String dni;

    @Column(length = 500)
    private String habilidades;

    @Column(length = 500)
    private String experiencia;

    private Integer horasCompletadas = 0;

    private Integer actividadesCompletadas = 0;

    private BigDecimal calificacion = BigDecimal.ZERO;

    @Column(length = 255)
    private String imagenUrl; // Opcional

    @Column(nullable = false)
    private Boolean disponible = true;

    @Column(name = "fecha_registro", nullable = false)
    private LocalDateTime fechaRegistro = LocalDateTime.now();

    @PrePersist
    protected void onCreate() {
        if (this.disponible == null) {
            this.disponible = true;
        }
        if (this.fechaRegistro == null) {
            this.fechaRegistro = LocalDateTime.now();
        }
    }

    // Relación 1:1 inversa con Usuario
    @OneToOne
    @JoinColumn(name = "usuario_id", nullable = false, unique = true)
    private Usuario usuario;

    // Relación Many-to-Many con Actividad a través de Inscripcion (gestionada por Inscripcion)
}