package com.ayniperu.ayniperu.service;

import com.ayniperu.ayniperu.dto.VoluntarioUpdateDTO;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.repository.UsuarioRepository;
import com.ayniperu.ayniperu.repository.VoluntarioRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VoluntarioServiceImpl implements VoluntarioService {

    private final VoluntarioRepository voluntarioRepository;
    private final UsuarioRepository usuarioRepository;

    @Override
    public Voluntario getPerfil(Long usuarioId) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioIdWithUser(usuarioId);
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado");
        }
        return voluntario;
    }

    @Override
    @Transactional
    public Voluntario actualizarPerfil(Long usuarioId, VoluntarioUpdateDTO updateDTO) {
        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuarioId);
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado");
        }

        // Actualizar solo los campos del voluntario
        if (updateDTO.getHabilidades() != null) {
            voluntario.setHabilidades(updateDTO.getHabilidades());
        }
        if (updateDTO.getExperiencia() != null) {
            voluntario.setExperiencia(updateDTO.getExperiencia());
        }
        if (updateDTO.getDisponible() != null) {
            voluntario.setDisponible(updateDTO.getDisponible());
        }

        return voluntarioRepository.save(voluntario);
    }

    @Override
    public List<Voluntario> listarTodosVoluntarios() {
        return voluntarioRepository.findAllWithUser();
    }

    @Override
    public Voluntario obtenerVoluntarioPorId(Long voluntarioId) {
        return voluntarioRepository.findById(voluntarioId)
                .orElseThrow(() -> new RuntimeException("Voluntario no encontrado"));
    }

    @Override
    @Transactional
    public Voluntario actualizarVoluntarioPorAdmin(Long voluntarioId, VoluntarioUpdateDTO updateDTO) {
        Voluntario voluntario = voluntarioRepository.findById(voluntarioId)
                .orElseThrow(() -> new RuntimeException("Voluntario no encontrado"));

        // Actualizar datos del usuario
        Usuario usuario = voluntario.getUsuario();
        if (updateDTO.getNombre() != null) {
            usuario.setNombre(updateDTO.getNombre());
        }
        if (updateDTO.getApellido() != null) {
            usuario.setApellido(updateDTO.getApellido());
        }
        if (updateDTO.getEmail() != null) {
            usuario.setEmail(updateDTO.getEmail());
        }
        if (updateDTO.getTelefono() != null) {
            usuario.setTelefono(updateDTO.getTelefono());
        }
        if (updateDTO.getDireccion() != null) {
            usuario.setDireccion(updateDTO.getDireccion());
        }
        usuarioRepository.save(usuario);

        // Actualizar datos del voluntario
        if (updateDTO.getDni() != null) {
            voluntario.setDni(updateDTO.getDni());
        }
        if (updateDTO.getHabilidades() != null) {
            voluntario.setHabilidades(updateDTO.getHabilidades());
        }
        if (updateDTO.getExperiencia() != null) {
            voluntario.setExperiencia(updateDTO.getExperiencia());
        }
        if (updateDTO.getDisponible() != null) {
            voluntario.setDisponible(updateDTO.getDisponible());
        }

        return voluntarioRepository.save(voluntario);
    }

    @Override
    @Transactional
    public void cambiarDisponibilidad(Long voluntarioId, Boolean disponible) {
        Voluntario voluntario = voluntarioRepository.findById(voluntarioId)
                .orElseThrow(() -> new RuntimeException("Voluntario no encontrado"));

        voluntario.setDisponible(disponible);
        voluntarioRepository.save(voluntario);
    }
}