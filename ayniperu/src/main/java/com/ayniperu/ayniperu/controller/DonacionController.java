package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.DonacionCreateDTO;
import com.ayniperu.ayniperu.dto.DonacionResponseDTO;
import com.ayniperu.ayniperu.model.Donacion;
import com.ayniperu.ayniperu.model.Usuario;
import com.ayniperu.ayniperu.model.Voluntario;
import com.ayniperu.ayniperu.service.DonacionService;
import com.ayniperu.ayniperu.service.UsuarioService;
import com.ayniperu.ayniperu.repository.VoluntarioRepository;
import com.ayniperu.ayniperu.repository.DonacionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/donaciones")
public class DonacionController {

    @Autowired
    private DonacionService donacionService;

    @Autowired
    private UsuarioService usuarioService;

    @Autowired
    private VoluntarioRepository voluntarioRepository;

    @Autowired
    private DonacionRepository donacionRepository;

    @PostMapping
    public ResponseEntity<DonacionResponseDTO> crearDonacion(@RequestBody DonacionCreateDTO createDTO) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        Donacion donacion = donacionService.crearDonacion(createDTO, usuario.getId());
        return ResponseEntity.ok(donacionService.convertirADTO(donacion));
    }

    @GetMapping("/mis-donaciones")
    public ResponseEntity<List<DonacionResponseDTO>> obtenerMisDonaciones() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        String username = auth.getName();
        Usuario usuario = usuarioService.findByUsername(username);

        Voluntario voluntario = voluntarioRepository.findByUsuarioId(usuario.getId());
        if (voluntario == null) {
            throw new RuntimeException("Voluntario no encontrado");
        }

        List<Donacion> donaciones = donacionRepository.findByVoluntario(voluntario);
        List<DonacionResponseDTO> dtos = donaciones.stream()
                .map(donacionService::convertirADTO)
                .collect(Collectors.toList());

        return ResponseEntity.ok(dtos);
    }
}