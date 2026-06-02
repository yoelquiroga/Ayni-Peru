package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.AliadoDTO;
import com.ayniperu.ayniperu.exception.ResourceNotFoundException;
import com.ayniperu.ayniperu.model.Aliado;
import com.ayniperu.ayniperu.repository.AliadoRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AliadoServiceImpl implements AliadoService {

    private final AliadoRepository aliadoRepository;

    @Override
    public List<AliadoDTO> listarAliadosActivos() {
        return aliadoRepository.findByActivoTrue().stream()
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<AliadoDTO> listarTodos() {
        return aliadoRepository.findAll().stream()
                .map(this::convertirADTO)
                .collect(Collectors.toList());
    }

    @Override
    public AliadoDTO obtenerAliadoPorId(Long id) {
        Aliado aliado = aliadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Aliado no encontrado"));
        return convertirADTO(aliado);
    }

    @Override
    @Transactional
    public Aliado crearAliado(AliadoDTO aliadoDTO) {
        Aliado aliado = Aliado.builder()
                .nombre(aliadoDTO.getNombre())
                .logoUrl(aliadoDTO.getLogoUrl())
                .sitioWeb(aliadoDTO.getSitioWeb())
                .activo(true)
                .build();

        return aliadoRepository.save(aliado);
    }

    @Override
    @Transactional
    public Aliado actualizarAliado(Long id, AliadoDTO aliadoDTO) {
        Aliado aliado = aliadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Aliado no encontrado"));

        aliado.setNombre(aliadoDTO.getNombre());
        aliado.setLogoUrl(aliadoDTO.getLogoUrl());
        aliado.setSitioWeb(aliadoDTO.getSitioWeb());

        return aliadoRepository.save(aliado);
    }

    @Override
    @Transactional
    public void eliminarAliado(Long id) {
        if (!aliadoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Aliado no encontrado");
        }
        aliadoRepository.deleteById(id);
    }

    @Override
    @Transactional
    public Aliado inactivarAliado(Long id) {
        Aliado aliado = aliadoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Aliado no encontrado"));
        aliado.setActivo(false);
        return aliadoRepository.save(aliado);
    }

    private AliadoDTO convertirADTO(Aliado aliado) {
        return AliadoDTO.builder()
                .id(aliado.getId())
                .nombre(aliado.getNombre())
                .logoUrl(aliado.getLogoUrl())
                .sitioWeb(aliado.getSitioWeb())
                .activo(aliado.getActivo())
                .build();
    }
}