package com.ayniperu.ayniperu.controller;

import com.ayniperu.ayniperu.dto.DonacionResponseDTO;
import com.ayniperu.ayniperu.service.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    @Autowired
    private DonacionService donacionService;

    @GetMapping("/dashboard")
    public ResponseEntity<String> dashboard() {
        return ResponseEntity.ok("Dashboard Metrics");
    }

    @GetMapping("/donaciones")
    public ResponseEntity<List<DonacionResponseDTO>> listarDonaciones() {
        return ResponseEntity.ok(donacionService.listarDonaciones());
    }
}