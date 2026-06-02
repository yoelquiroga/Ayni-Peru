package com.ayniperu.ayniperu.dto;

import lombok.Data;

@Data
public class CambiarPasswordDTO {
    private String passwordActual;
    private String passwordNueva;
}