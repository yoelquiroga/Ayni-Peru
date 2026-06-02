package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.VoluntarioUpdateDTO;
import com.ayniperu.ayniperu.model.Voluntario;

import java.util.List;

public interface VoluntarioService {

    /**
     * Obtiene el perfil de un voluntario por el ID del usuario.
     * Se usa en el VoluntarioController para mostrar "Mi Perfil".
     */
    Voluntario getPerfil(Long usuarioId);

    /**
     * Actualiza los datos del perfil de un voluntario.
     * Se usa en el VoluntarioController al editar el perfil.
     */
    Voluntario actualizarPerfil(Long usuarioId, VoluntarioUpdateDTO updateDTO);

    /**
     * Lista todos los voluntarios (para el admin).
     * Se usa en el dashboard del admin.
     */
    List<Voluntario> listarTodosVoluntarios();

    /**
     * Obtiene un voluntario por su ID.
     * Se usa en el modal de edición del admin.
     */
    Voluntario obtenerVoluntarioPorId(Long voluntarioId);

    /**
     * Actualiza un voluntario desde el admin.
     * Se usa en el modal de edición del admin.
     */
    Voluntario actualizarVoluntarioPorAdmin(Long voluntarioId, VoluntarioUpdateDTO updateDTO);

    /**
     * Cambia la disponibilidad de un voluntario.
     * Se usa en el botón de activar/desactivar del admin.
     */
    void cambiarDisponibilidad(Long voluntarioId, Boolean disponible);
}