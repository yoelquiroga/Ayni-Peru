package com.ayniperu.ayniperu.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class AliadoDTO {
    private Long id;
    private String nombre;
    private String logoUrl;
    private String sitioWeb;
    private Boolean activo;
}