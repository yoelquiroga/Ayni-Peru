package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.DonacionCreateDTO;
import com.ayniperu.ayniperu.dto.DonacionResponseDTO;
import com.ayniperu.ayniperu.model.Donacion;

import java.util.List;

public interface DonacionService {

    Donacion crearDonacion(DonacionCreateDTO createDTO, Long usuarioId);

    DonacionResponseDTO convertirADTO(Donacion donacion);

    List<DonacionResponseDTO> listarDonaciones();
}