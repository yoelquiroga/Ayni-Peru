import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DonacionService } from '../../../core/services/donacion.service';
import { DonacionResponseDTO } from '../../../core/models/donacion.model';

@Component({
  selector: 'app-mis-donaciones',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './mis-donaciones.html',
  styleUrl: './mis-donaciones.scss'
})
export class MisDonacionesComponent implements OnInit {
  donaciones: DonacionResponseDTO[] = [];
  loading = true;
  errorMessage = '';

  constructor(private donacionService: DonacionService) {}

  ngOnInit(): void {
    this.cargarDonaciones();
  }

  cargarDonaciones(): void {
    this.loading = true;
    this.donacionService.obtenerMisDonaciones().subscribe({
      next: (data: DonacionResponseDTO[]) => {
        this.donaciones = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar donaciones:', error);
        this.errorMessage = 'No se pudieron cargar tus donaciones';
        this.loading = false;
      }
    });
  }

  getTipoBadgeClass(tipo: string): string {
    switch (tipo) {
      case 'Alimentos': return 'badge-alimentos';
      case 'Ropa': return 'badge-ropa';
      case 'Dinero': return 'badge-dinero';
      case 'Medicinas': return 'badge-medicinas';
      case 'Útiles Escolares': return 'badge-utiles';
      default: return 'badge-default';
    }
  }

  getTotalDonaciones(): number {
    return this.donaciones.length;
  }

  getTotalDinero(): number {
    return this.donaciones
      .filter(d => d.tipo === 'Dinero')
      .reduce((sum, d) => sum + d.cantidad, 0);
  }
}