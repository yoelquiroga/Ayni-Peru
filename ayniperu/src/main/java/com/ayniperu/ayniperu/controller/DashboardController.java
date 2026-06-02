package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/dashboard")
@PreAuthorize("hasRole('ADMIN')")
@CrossOrigin(origins = "http://localhost:4200")
public class DashboardController {

    @Autowired
    private VoluntarioRepository voluntarioRepository;

    @Autowired
    private ActividadRepository actividadRepository;

    @Autowired
    private BeneficiarioRepository beneficiarioRepository;

    @Autowired
    private DonacionRepository donacionRepository;

    @Autowired
    private AliadoRepository aliadoRepository;

    @GetMapping("/metricas")
    public ResponseEntity<Map<String, Object>> obtenerMetricas() {
        Map<String, Object> metricas = new HashMap<>();

        // Contadores
        metricas.put("totalVoluntarios", voluntarioRepository.count());
        metricas.put("totalActividades", actividadRepository.count());
        metricas.put("totalBeneficiarios", beneficiarioRepository.count());
        metricas.put("totalDonaciones", donacionRepository.count());
        metricas.put("totalAliados", aliadoRepository.count());

        // Voluntarios disponibles
        long voluntariosDisponibles = voluntarioRepository.findAll().stream()
                .filter(v -> v.getDisponible())
                .count();
        metricas.put("voluntariosDisponibles", voluntariosDisponibles);

        // Actividades por estado
        long actividadesPendientes = actividadRepository.findAll().stream()
                .filter(a -> "PENDIENTE".equals(a.getEstado()))
                .count();
        metricas.put("actividadesPendientes", actividadesPendientes);

        // Beneficiarios atendidos
        long beneficiariosAtendidos = beneficiarioRepository.findAll().stream()
                .filter(b -> b.getAtendido())
                .count();
        metricas.put("beneficiariosAtendidos", beneficiariosAtendidos);

        return ResponseEntity.ok(metricas);
    }
}