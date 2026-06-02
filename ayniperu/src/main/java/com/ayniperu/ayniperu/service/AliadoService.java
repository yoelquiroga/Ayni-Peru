package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.AliadoDTO;
import com.ayniperu.ayniperu.model.Aliado;

import java.util.List;

public interface AliadoService {
    List<AliadoDTO> listarAliadosActivos();
    List<AliadoDTO> listarTodos();
    AliadoDTO obtenerAliadoPorId(Long id);
    Aliado crearAliado(AliadoDTO aliadoDTO);
    Aliado actualizarAliado(Long id, AliadoDTO aliadoDTO);
    void eliminarAliado(Long id);
    Aliado inactivarAliado(Long id);
}