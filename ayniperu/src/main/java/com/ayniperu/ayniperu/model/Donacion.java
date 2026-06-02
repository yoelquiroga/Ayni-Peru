package com.ayniperu.ayniperu.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "donaciones")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Donacion {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 50)
    private String tipo; // Alimentos, Ropa, Dinero, Medicinas

    @Column(nullable = false)
    private Double cantidad;

    @Column(nullable = false, length = 20)
    private String unidad; // kg, unidades, soles, etc.

    @Column(length = 200)
    private String descripcion;

    @Column(length = 20)
    private String metodoPago; // Solo si tipo = 'Dinero'

    @Column(name = "fecha_donacion", nullable = false)
    private LocalDateTime fechaDonacion = LocalDateTime.now();

    // Relación N:1 con Voluntario (una donación la hace un voluntario)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "voluntario_id", nullable = false)
    private Voluntario voluntario;

    // Relación N:1 con Beneficiario (una donación es para un beneficiario)
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "beneficiario_id", nullable = false)
    private Beneficiario beneficiario;
}