package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.AliadoDTO;
import com.ayniperu.ayniperu.model.Aliado;
import com.ayniperu.ayniperu.service.AliadoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/aliados")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class AliadoController {

    @Autowired
    private AliadoService aliadoService;

    @GetMapping("/activos")
    public ResponseEntity<List<AliadoDTO>> listarAliadosActivos() {
        return ResponseEntity.ok(aliadoService.listarAliadosActivos());
    }

    @PutMapping("/{id}/inactivar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Aliado> inactivarAliado(@PathVariable Long id) {
        return ResponseEntity.ok(aliadoService.inactivarAliado(id));
    }
}