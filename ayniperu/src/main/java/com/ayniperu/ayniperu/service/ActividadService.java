package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.ActividadCreateDTO;
import com.ayniperu.ayniperu.dto.ActividadDetalleDTO;
import com.ayniperu.ayniperu.dto.ActividadResumenDTO;
import com.ayniperu.ayniperu.dto.ActividadUpdateDTO;
import com.ayniperu.ayniperu.model.Actividad;

import java.util.List;

public interface ActividadService {

    /**
     * Lista todas las actividades activas para el voluntario.
     */
    List<ActividadResumenDTO> listarActividadesActivas();

    /**
     * Lista TODAS las actividades (para admin).
     */
    List<ActividadResumenDTO> listarTodasActividades();

    /**
     * Obtiene los detalles de una actividad.
     */
    ActividadDetalleDTO obtenerActividadPorId(Long id);

    /**
     * Crea una nueva actividad.
     */
    Actividad crearActividad(ActividadCreateDTO createDTO);

    /**
     * Actualiza una actividad existente.
     */
    Actividad actualizarActividad(Long id, ActividadUpdateDTO updateDTO);

    /**
     * Cancela una actividad (cambia estado a CANCELADA).
     */
    Actividad cancelarActividad(Long id);

    /**
     * Elimina una actividad.
     */
    void eliminarActividad(Long id);
}