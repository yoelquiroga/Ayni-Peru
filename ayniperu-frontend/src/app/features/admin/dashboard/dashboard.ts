import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../../core/services/dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent implements OnInit {
  metricas: any = {
    totalVoluntarios: 0,
    totalActividades: 0,
    totalBeneficiarios: 0,
    totalDonaciones: 0,
    totalAliados: 0,
    voluntariosDisponibles: 0,
    actividadesPendientes: 0,
    beneficiariosAtendidos: 0
  };
  
  loading: boolean = false;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.cargarMetricas();
  }

  cargarMetricas(): void {
    this.loading = true;
    this.dashboardService.obtenerMetricas().subscribe({
      next: (data: any) => {
        this.metricas = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar métricas:', error);
        this.loading = false;
      }
    });
  }
}