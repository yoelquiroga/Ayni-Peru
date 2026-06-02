import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ActividadService } from '../../core/services/actividad.service';
import { ActividadResumenDTO } from '../../core/models/actividad.model';

@Component({
  selector: 'app-actividades',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './actividades.html',
  styleUrls: ['./actividades.scss']
})
export class ActividadesComponent implements OnInit {
  actividades: ActividadResumenDTO[] = [];
  actividadesFiltradas: ActividadResumenDTO[] = [];
  categoriaSeleccionada: string = 'Todas';
  loading = false;
  errorMessage = '';

  categorias = ['Todas', 'Limpieza', 'Distribución', 'Educación', 'Salud', 'Medio Ambiente'];

  constructor(private actividadService: ActividadService) {}

  ngOnInit(): void {
    this.cargarActividades();
  }

  cargarActividades(): void {
    this.loading = true;
    this.actividadService.listarActividadesActivas().subscribe({
      next: (data) => {
        this.actividades = data;
        this.actividadesFiltradas = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar actividades:', error);
        this.errorMessage = 'No se pudieron cargar las actividades';
        this.loading = false;
      }
    });
  }

  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    if (categoria === 'Todas') {
      this.actividadesFiltradas = this.actividades;
    } else {
      this.actividadesFiltradas = this.actividades.filter(
        act => act.categoria === categoria
      );
    }
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'estado-pendiente';
      case 'EN_PROGRESO': return 'estado-progreso';
      case 'COMPLETADA': return 'estado-completada';
      case 'CANCELADA': return 'estado-cancelada';
      default: return '';
    }
  }

  getEstadoTexto(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'Próximamente';
      case 'EN_PROGRESO': return 'En Progreso';
      case 'COMPLETADA': return 'Completada';
      case 'CANCELADA': return 'Cancelada';
      default: return estado;
    }
  }
}