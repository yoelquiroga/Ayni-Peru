package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.BeneficiarioCardDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioCreateDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioDetalleDTO;
import com.ayniperu.ayniperu.dto.BeneficiarioUpdateDTO;
import com.ayniperu.ayniperu.model.Beneficiario;
import com.ayniperu.ayniperu.service.BeneficiarioService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/beneficiarios")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")
public class AdminBeneficiarioController {

    @Autowired
    private BeneficiarioService beneficiarioService;

    /**
     * Lista todos los beneficiarios (atendidos y no atendidos).
     */
    @GetMapping
    public ResponseEntity<List<BeneficiarioCardDTO>> listarTodos() {
        return ResponseEntity.ok(beneficiarioService.listarTodos());
    }

    /**
     * Obtiene los detalles de un beneficiario específico.
     */
    @GetMapping("/{id}")
    public ResponseEntity<BeneficiarioDetalleDTO> obtenerBeneficiario(@PathVariable Long id) {
        return ResponseEntity.ok(beneficiarioService.obtenerBeneficiarioPorId(id));
    }

    /**
     * Crea un nuevo beneficiario.
     */
    @PostMapping
    public ResponseEntity<Beneficiario> crearBeneficiario(@RequestBody BeneficiarioCreateDTO createDTO) {
        return ResponseEntity.ok(beneficiarioService.crearBeneficiario(createDTO));
    }

    /**
     * Actualiza un beneficiario existente.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Beneficiario> actualizarBeneficiario(
            @PathVariable Long id,
            @RequestBody BeneficiarioUpdateDTO updateDTO) {
        return ResponseEntity.ok(beneficiarioService.actualizarBeneficiario(id, updateDTO));
    }

    /**
     * Cambia el estado de atendido de un beneficiario.
     */
    @PatchMapping("/{id}/atendido")
    public ResponseEntity<Map<String, Object>> toggleAtendido(
            @PathVariable Long id,
            @RequestBody Map<String, Boolean> request) {

        try {
            Boolean atendido = request.get("atendido");
            if (atendido == null) {
                return ResponseEntity.badRequest()
                        .body(Map.of("error", "El campo 'atendido' es requerido"));
            }

            beneficiarioService.cambiarEstadoAtendido(id, atendido);

            return ResponseEntity.ok(Map.of(
                    "message", "Estado de atención actualizado correctamente",
                    "atendido", atendido
            ));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest()
                    .body(Map.of("error", e.getMessage()));
        }
    }

    /**
     * Elimina un beneficiario (soft delete).
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarBeneficiario(@PathVariable Long id) {
        beneficiarioService.eliminarBeneficiario(id);
        return ResponseEntity.ok().build();
    }
}