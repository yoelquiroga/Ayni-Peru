package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.DonacionCreateDTO;
import com.ayniperu.ayniperu.dto.DonacionResponseDTO;
import com.ayniperu.ayniperu.model.Donacion;
import com.ayniperu.ayniperu.model.Beneficiario;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.repository.DonacionRepository;
import com.ayniperu.ayniperu.repository.VoluntarioRepository;
import com.ayniperu.ayniperu.repository.BeneficiarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonacionServiceImpl implements DonacionService {

    private final DonacionRepository donacionRepository;
    private final VoluntarioRepository voluntarioRepository;
    private final BeneficiarioRepository beneficiarioRepository;

    @Override
    @Transactional
    public Donacion crearDonacion(DonacionCreateDTO createDTO, Long usuarioId) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuarioId);
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado para el usuario ID: " + usuarioId);
        }

        Beneficiario beneficiario = beneficiarioRepository.findById(createDTO.getBeneficiarioId())
                .orElseThrow(() -> new RuntimeException("Beneficiario no encontrado"));

        Donacion donacion = Donacion.builder()
                .tipo(createDTO.getTipo())
                .cantidad(createDTO.getCantidad())
                .unidad(createDTO.getUnidad())
                .descripcion(createDTO.getDescripcion())
                .metodoPago(createDTO.getMetodoPago())
                .voluntario(voluntario)
                .beneficiario(beneficiario)
                .build();

        return donacionRepository.save(donacion);
    }

    // En DonacionServiceImpl.java
    @Override
    public DonacionResponseDTO convertirADTO(Donacion donacion) {
        DonacionResponseDTO dto = new DonacionResponseDTO();
        dto.setId(donacion.getId());
        dto.setTipo(donacion.getTipo());
        dto.setCantidad(donacion.getCantidad());
        dto.setUnidad(donacion.getUnidad());
        dto.setDescripcion(donacion.getDescripcion());
        dto.setMetodoPago(donacion.getMetodoPago());
        dto.setFechaDonacion(donacion.getFechaDonacion());

        // Voluntario
        dto.setVoluntarioId(donacion.getVoluntario().getId());
        dto.setVoluntarioNombre(
                donacion.getVoluntario().getUsuario().getNombre() + " " +
                        donacion.getVoluntario().getUsuario().getApellido()
        );

        // Beneficiario
        dto.setBeneficiarioId(donacion.getBeneficiario().getId());
        dto.setBeneficiarioNombre(donacion.getBeneficiario().getNombre());

        return dto;
    }


    @Override
    public List<DonacionResponseDTO> listarDonaciones() {
        return donacionRepository.findAll().stream()
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }


}