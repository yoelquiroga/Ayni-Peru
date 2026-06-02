package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.ActividadCreateDTO;
import com.ayniperu.ayniperu.dto.ActividadDetalleDTO;
import com.ayniperu.ayniperu.dto.ActividadResumenDTO;
import com.ayniperu.ayniperu.dto.ActividadUpdateDTO;
import com.ayniperu.ayniperu.model.Actividad;
import com.ayniperu.ayniperu.service.CloudinaryService;
import com.ayniperu.ayniperu.service.ActividadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/admin/actividades")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200", allowedHeaders = "*", allowCredentials = "true")  // ← DEBE ESTAR ESTA LÍNEA
public class AdminActividadController {

    @Autowired
    private ActividadService actividadService;

    /**
     * Lista todas las actividades (todos los estados).
     */
    @GetMapping
    public ResponseEntity<List<ActividadResumenDTO>> listarTodas() {
        return ResponseEntity.ok(actividadService.listarTodasActividades());
    }

    /**
     * Obtiene los detalles de una actividad específica.
     */
    @GetMapping("/{id}")
    public ResponseEntity<ActividadDetalleDTO> obtenerActividad(@PathVariable Long id) {
        return ResponseEntity.ok(actividadService.obtenerActividadPorId(id));
    }

    /**
     * Crea una nueva actividad.
     */
    @PostMapping
    public ResponseEntity<Actividad> crearActividad(@RequestBody ActividadCreateDTO createDTO) {
        return ResponseEntity.ok(actividadService.crearActividad(createDTO));
    }

    /**
     * Actualiza una actividad existente.
     */
    @PutMapping("/{id}")
    public ResponseEntity<Actividad> actualizarActividad(
            @PathVariable Long id,
            @RequestBody ActividadUpdateDTO updateDTO) {
        return ResponseEntity.ok(actividadService.actualizarActividad(id, updateDTO));
    }

    /**
     * Cancela una actividad (cambia estado a CANCELADA).
     */
    @PatchMapping("/{id}/cancelar")
    public ResponseEntity<Void> cancelarActividad(@PathVariable Long id) {
        actividadService.cancelarActividad(id);
        return ResponseEntity.ok().build();
    }

    /**
     * Elimina una actividad.
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> eliminarActividad(@PathVariable Long id) {
        actividadService.eliminarActividad(id);
        return ResponseEntity.ok().build();
    }


}