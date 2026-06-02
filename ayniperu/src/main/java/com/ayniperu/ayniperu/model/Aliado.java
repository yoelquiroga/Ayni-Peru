package com.ayniperu.ayniperu.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "aliados")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Aliado {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 200)
    private String nombre;

    @Column(nullable = false, length = 255)
    private String logoUrl; // Obligatorio (imagen del logo)

    @Column(length = 255)
    private String sitioWeb;

    @Column(nullable = false)
    private Boolean activo = true;
}

