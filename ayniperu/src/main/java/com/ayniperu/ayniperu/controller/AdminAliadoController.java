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
@RequestMapping("/api/admin/aliados")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminAliadoController {

    @Autowired
    private AliadoService aliadoService;

    @GetMapping
    public ResponseEntity<List<AliadoDTO>> listarTodos() {
        return ResponseEntity.ok(aliadoService.listarTodos());
    }

    @GetMapping("/{id}")
    public ResponseEntity<AliadoDTO> obtenerAliado(@PathVariable Long id) {
        return ResponseEntity.ok(aliadoService.obtenerAliadoPorId(id));
    }

    @PostMapping
    public ResponseEntity<Aliado> crearAliado(@RequestBody AliadoDTO aliadoDTO) {
        return ResponseEntity.ok(aliadoService.crearAliado(aliadoDTO));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Aliado> actualizarAliado(
            @PathVariable Long id,
            @RequestBody AliadoDTO aliadoDTO) {
        return ResponseEntity.ok(aliadoService.actualizarAliado(id, aliadoDTO));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarAliado(@PathVariable Long id) {
        aliadoService.eliminarAliado(id);
        return ResponseEntity.ok().build();
    }
}