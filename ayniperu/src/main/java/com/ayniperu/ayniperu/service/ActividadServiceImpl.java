package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.ActividadCreateDTO;
import com.ayniperu.ayniperu.dto.ActividadResumenDTO;
import com.ayniperu.ayniperu.dto.ActividadDetalleDTO;
import com.ayniperu.ayniperu.dto.ActividadUpdateDTO;
import com.ayniperu.ayniperu.dto.VoluntarioCardDTO;
import com.ayniperu.ayniperu.model.Actividad;
import com.ayniperu.ayniperu.repository.ActividadRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ActividadServiceImpl implements ActividadService {

    private final ActividadRepository actividadRepository;

    @Override
    public List<ActividadResumenDTO> listarActividadesActivas() {
        List<String> estadosActivos = Arrays.asList("PENDIENTE", "EN_PROGRESO");
        return actividadRepository.findByEstadoIn(estadosActivos).stream()
                .map(this::convertirAResumenDTO)
                .collect(Collectors.toList());
    }

    @Override
    public List<ActividadResumenDTO> listarTodasActividades() {
        return actividadRepository.findAll().stream()
                .map(this::convertirAResumenDTO)
                .collect(Collectors.toList());
    }

    @Override
    public ActividadDetalleDTO obtenerActividadPorId(Long id) {
        Actividad a = actividadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        List<VoluntarioCardDTO> inscritos = a.getInscripciones().stream()
                .map(i -> VoluntarioCardDTO.builder()
                        .nombre(i.getVoluntario().getUsuario().getNombre())
                        .apellido(i.getVoluntario().getUsuario().getApellido())
                        .habilidades(i.getVoluntario().getHabilidades())
                        .build())
                .collect(Collectors.toList());

        return ActividadDetalleDTO.builder()
                .id(a.getId())
                .nombre(a.getNombre())
                .descripcion(a.getDescripcion())
                .categoria(a.getCategoria())
                .fecha(a.getFecha())
                .horaInicio(a.getHoraInicio())
                .horaFin(a.getHoraFin())
                .lugar(a.getLugar())
                .imagenUrl(a.getImagenUrl())
                .estado(a.getEstado())
                .cuposTotales(a.getCuposTotales())
                .cuposDisponibles(a.getCuposDisponibles())
                .inscritos(inscritos)
                .build();
    }

    @Override
    @Transactional
    public Actividad crearActividad(ActividadCreateDTO dto) {
        Actividad actividad = Actividad.builder()
                .nombre(dto.getNombre())
                .descripcion(dto.getDescripcion())
                .categoria(dto.getCategoria())
                .fecha(dto.getFecha())
                .horaInicio(dto.getHoraInicio())
                .horaFin(dto.getHoraFin())
                .lugar(dto.getLugar())
                .imagenUrl(dto.getImagenUrl() != null ?
                        dto.getImagenUrl() : "https://via.placeholder.com/400x300?text=Actividad")
                .estado("PENDIENTE")
                .cuposTotales(dto.getCuposTotales())
                .cuposDisponibles(dto.getCuposTotales())
                .fechaCreacion(LocalDateTime.now())
                .build();

        return actividadRepository.save(actividad);
    }

    @Override
    @Transactional
    public Actividad actualizarActividad(Long id, ActividadUpdateDTO dto) {
        Actividad a = actividadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));

        if (dto.getNombre() != null) a.setNombre(dto.getNombre());
        if (dto.getDescripcion() != null) a.setDescripcion(dto.getDescripcion());
        if (dto.getCategoria() != null) a.setCategoria(dto.getCategoria());
        if (dto.getFecha() != null) a.setFecha(dto.getFecha());
        if (dto.getHoraInicio() != null) a.setHoraInicio(dto.getHoraInicio());
        if (dto.getHoraFin() != null) a.setHoraFin(dto.getHoraFin());
        if (dto.getLugar() != null) a.setLugar(dto.getLugar());
        if (dto.getImagenUrl() != null) a.setImagenUrl(dto.getImagenUrl());
        if (dto.getEstado() != null) a.setEstado(dto.getEstado());
        if (dto.getCuposTotales() != null) a.setCuposTotales(dto.getCuposTotales());
        if (dto.getCuposDisponibles() != null) a.setCuposDisponibles(dto.getCuposDisponibles());


        return actividadRepository.save(a);
    }

    @Override
    @Transactional
    public Actividad cancelarActividad(Long id) {
        Actividad a = actividadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));
        a.setEstado("CANCELADA");
        return actividadRepository.save(a);
    }

    @Override
    @Transactional
    public void eliminarActividad(Long id) {
        Actividad a = actividadRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Actividad no encontrada"));
        actividadRepository.delete(a);
    }

    // Método helper
    private ActividadResumenDTO convertirAResumenDTO(Actividad a) {
        return ActividadResumenDTO.builder()
                .id(a.getId())
                .nombre(a.getNombre())
                .fecha(a.getFecha())
                .lugar(a.getLugar())
                .categoria(a.getCategoria())
                .estado(a.getEstado())
                .imagenUrl(a.getImagenUrl())
                .cuposDisponibles(a.getCuposDisponibles())
                .cuposTotales(a.getCuposTotales())
                .build();
    }
}