import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DonacionService } from '../../../core/services/donacion.service';

@Component({
  selector: 'app-donaciones',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './donaciones.html',
  styleUrls: ['./donaciones.scss']
})
export class DonacionesComponent implements OnInit {
  donaciones: any[] = [];
  donacionesFiltradas: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;

  constructor(private donacionService: DonacionService) {}

  ngOnInit(): void {
    this.cargarDonaciones();
  }

  cargarDonaciones(): void {
    this.loading = true;
    this.donacionService.listarDonaciones().subscribe({
      next: (data: any) => {
        this.donaciones = data;
        this.donacionesFiltradas = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar donaciones:', error);
        this.loading = false;
        alert('Error al cargar las donaciones');
      }
    });
  }

  buscarDonacion(): void {
    if (!this.searchTerm.trim()) {
      this.donacionesFiltradas = this.donaciones;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.donacionesFiltradas = this.donaciones.filter(d =>
      d.tipo.toLowerCase().includes(term) ||
      d.voluntarioNombre.toLowerCase().includes(term) ||
      d.beneficiarioNombre.toLowerCase().includes(term)
    );
  }

  getTipoBadgeClass(tipo: string): string {
    switch(tipo) {
      case 'Alimentos': return 'badge-alimentos';
      case 'Ropa': return 'badge-ropa';
      case 'Dinero': return 'badge-dinero';
      case 'Medicinas': return 'badge-medicinas';
      default: return 'badge-otro';
    }
  }
}