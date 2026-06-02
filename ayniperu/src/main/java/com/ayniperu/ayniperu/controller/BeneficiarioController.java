package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.BeneficiarioCardDTO;
import com.ayniperu.ayniperu.model.Beneficiario;
import com.ayniperu.ayniperu.service.BeneficiarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import com.ayniperu.ayniperu.dto.BeneficiarioDetalleDTO;

import java.util.List;

@RestController
@RequestMapping("/api/beneficiarios")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class BeneficiarioController {

    @Autowired
    private BeneficiarioService beneficiarioService;

    /**
     * Lista todos los beneficiarios que aún no han sido atendidos.
     * Se usa en la vista "Donar" del voluntario.
     */
    @GetMapping("/activos")
    public ResponseEntity<List<BeneficiarioCardDTO>> listarBeneficiariosActivos() {
        return ResponseEntity.ok(beneficiarioService.listarBeneficiariosActivos());
    }

    /**
     * Marca a un beneficiario como atendido (soft delete lógico).
     * Se usa en el dashboard del admin.
     */
    @PutMapping("/{id}/atender")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Beneficiario> marcarComoAtendido(@PathVariable Long id) {
        return ResponseEntity.ok(beneficiarioService.marcarComoAtendido(id));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BeneficiarioDetalleDTO> obtenerBeneficiario(@PathVariable Long id) {
        BeneficiarioDetalleDTO beneficiario = beneficiarioService.obtenerBeneficiarioPorId(id);
        return ResponseEntity.ok(beneficiario);
    }
}