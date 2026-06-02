package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.BeneficiarioCardDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioCreateDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioDetalleDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioUpdateDTO;
import com.ayniperu.ayniperu.model.Beneficiario;
import com.ayniperu.ayniperu.repository.BeneficiarioRepository;
import com.ayniperu.ayniperu.repository.DonacionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BeneficiarioServiceImpl implements BeneficiarioService {

    private final BeneficiarioRepository beneficiarioRepository;
    private final DonacionRepository donacionRepository;

    @Override
    public List<BeneficiarioCardDTO> listarBeneficiariosActivos() {
        return beneficiarioRepository.findByAtendidoFalse().stream()
                .map(b -> BeneficiarioCardDTO.builder()
                        .id(b.getId())
                        .nombre(b.getNombre())
                        .apellido(b.getApellido())
                        .dni(b.getDni())
                        .telefono(b.getTelefono())
                        .necesidades(b.getNecesidades())
                        .direccion(b.getDireccion())
                        .motivo(b.getMotivo())
                        .imagenUrl(b.getImagenUrl())
                        .atendido(b.getAtendido())
                        .fechaRegistro(b.getFechaRegistro())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public List<BeneficiarioCardDTO> listarTodos() {
        return beneficiarioRepository.findAll().stream()
                .map(b -> BeneficiarioCardDTO.builder()
                        .id(b.getId())
                        .nombre(b.getNombre())
                        .apellido(b.getApellido())
                        .dni(b.getDni())
                        .telefono(b.getTelefono())
                        .necesidades(b.getNecesidades())
                        .direccion(b.getDireccion())
                        .motivo(b.getMotivo())
                        .imagenUrl(b.getImagenUrl())
                        .atendido(b.getAtendido())
                        .fechaRegistro(b.getFechaRegistro())
                        .build())
                .collect(Collectors.toList());
    }

    @Override
    public BeneficiarioDetalleDTO obtenerBeneficiarioPorId(Long id) {
        Beneficiario b = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));

        List<String> donantes = donacionRepository.findNombresDonantesByBeneficiarioId(id);

        return BeneficiarioDetalleDTO.builder()
                .id(b.getId())
                .nombre(b.getNombre())
                .apellido(b.getApellido())
                .dni(b.getDni())
                .telefono(b.getTelefono())
                .necesidades(b.getNecesidades())
                .direccion(b.getDireccion())
                .motivo(b.getMotivo())
                .imagenUrl(b.getImagenUrl())
                .atendido(b.getAtendido())
                .fechaRegistro(b.getFechaRegistro())
                .donantes(donantes)
                .build();
    }

    @Override
    @Transactional
    public Beneficiario crearBeneficiario(BeneficiarioCreateDTO dto) {
        Beneficiario beneficiario = Beneficiario.builder()
                .nombre(dto.getNombre())
                .apellido(dto.getApellido())
                .dni(dto.getDni())
                .telefono(dto.getTelefono())
                .direccion(dto.getDireccion())
                .necesidades(dto.getNecesidades())
                .motivo(dto.getMotivo())
                .imagenUrl(dto.getImagenUrl() != null ?
                        dto.getImagenUrl() : "https://via.placeholder.com/400x300?text=Beneficiario")
                .atendido(false)
                .fechaRegistro(LocalDateTime.now())
                .build();

        return beneficiarioRepository.save(beneficiario);
    }

    @Override
    @Transactional
    public Beneficiario actualizarBeneficiario(Long id, BeneficiarioUpdateDTO dto) {
        Beneficiario b = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));

        if (dto.getNombre() != null) b.setNombre(dto.getNombre());
        if (dto.getApellido() != null) b.setApellido(dto.getApellido());
        if (dto.getDni() != null) b.setDni(dto.getDni());
        if (dto.getTelefono() != null) b.setTelefono(dto.getTelefono());
        if (dto.getDireccion() != null) b.setDireccion(dto.getDireccion());
        if (dto.getNecesidades() != null) b.setNecesidades(dto.getNecesidades());
        if (dto.getMotivo() != null) b.setMotivo(dto.getMotivo());
        if (dto.getImagenUrl() != null) b.setImagenUrl(dto.getImagenUrl());
        if (dto.getAtendido() != null) b.setAtendido(dto.getAtendido());

        return beneficiarioRepository.save(b);
    }

    @Override
    @Transactional
    public void cambiarEstadoAtendido(Long id, Boolean atendido) {
        Beneficiario b = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));

        b.setAtendido(atendido);
        beneficiarioRepository.save(b);
    }

    @Override
    @Transactional
    public void eliminarBeneficiario(Long id) {
        Beneficiario b = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));

        beneficiarioRepository.delete(b);
    }

    @Override
    @Transactional
    public Beneficiario marcarComoAtendido(Long id) {
        Beneficiario b = beneficiarioRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));
        b.setAtendido(true);
        return beneficiarioRepository.save(b);
    }
}