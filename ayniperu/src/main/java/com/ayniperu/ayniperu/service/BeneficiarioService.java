package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.BeneficiarioCardDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioCreateDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioDetalleDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioUpdateDTO;
import com.ayniperu.ayniperu.model.Beneficiario;

import java.util.List;

public interface BeneficiarioService {

    /**
     * Lista beneficiarios que aún no han sido atendidos (para voluntarios).
     */
    List<BeneficiarioCardDTO> listarBeneficiariosActivos();

    /**
     * Lista TODOS los beneficiarios (para admin).
     */
    List<BeneficiarioCardDTO> listarTodos();

    /**
     * Obtiene los detalles de un beneficiario.
     */
    BeneficiarioDetalleDTO obtenerBeneficiarioPorId(Long id);

    /**
     * Crea un nuevo beneficiario.
     */
    Beneficiario crearBeneficiario(BeneficiarioCreateDTO createDTO);

    /**
     * Actualiza un beneficiario existente.
     */
    Beneficiario actualizarBeneficiario(Long id, BeneficiarioUpdateDTO updateDTO);

    /**
     * Cambia el estado de atendido de un beneficiario.
     */
    void cambiarEstadoAtendido(Long id, Boolean atendido);

    /**
     * Elimina un beneficiario (soft delete).
     */
    void eliminarBeneficiario(Long id);

    /**
     * Marca a un beneficiario como atendido (legacy).
     */
    Beneficiario marcarComoAtendido(Long id);
}