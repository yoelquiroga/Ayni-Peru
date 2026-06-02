package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.ActividadDetalleDTO;
import com.ayniperu.ayniperu.dto.ActividadResumenDTO;
import com.ayniperu.ayniperu.dto.ActividadCreateDTO;
import com.ayniperu.ayniperu.model.Actividad;
import com.ayniperu.ayniperu.service.ActividadService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/actividades")
public class ActividadController {

    @Autowired
    private ActividadService actividadService;

    /**
     * Lista todas las actividades activas (PENDIENTE, EN_PROGRESO).
     * Se usa en la landing page del voluntario.
     */
    @GetMapping
    public ResponseEntity<List<ActividadResumenDTO>> listarActividadesActivas() {
        return ResponseEntity.ok(actividadService.listarActividadesActivas());
    }

    /**
     * Crea una nueva actividad (solo ADMIN).
     * Se usa en el dashboard del admin.
     */
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Actividad> crearActividad(@RequestBody ActividadCreateDTO createDTO) {
        return ResponseEntity.ok(actividadService.crearActividad(createDTO));
    }

    /**
     * Cancela una actividad (cambia estado a CANCELADA, no elimina).
     * Se usa en el dashboard del admin.
     */
    @PutMapping("/{id}/cancelar")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Actividad> cancelarActividad(@PathVariable Long id) {
        return ResponseEntity.ok(actividadService.cancelarActividad(id));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ActividadDetalleDTO> obtenerActividad(@PathVariable Long id) {
        ActividadDetalleDTO actividad = actividadService.obtenerActividadPorId(id);
        return ResponseEntity.ok(actividad);
    }
}