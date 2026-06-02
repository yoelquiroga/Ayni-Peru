import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActividadService } from '../../../core/services/actividad.service';
import { ActividadModalComponent } from './modal/actividad-modal';

@Component({
  selector: 'app-actividades',
  standalone: true,
  imports: [CommonModule, FormsModule, ActividadModalComponent],
  templateUrl: './actividades.html',
  styleUrls: ['./actividades.scss']
})
export class ActividadesComponent implements OnInit {
  actividades: any[] = [];
  actividadesFiltradas: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  
  // Propiedades para el modal
  modalAbierto: boolean = false;
  actividadIdEditar: number | null = null;

  constructor(private actividadService: ActividadService) {}

  ngOnInit(): void {
    this.cargarActividades();
  }

  cargarActividades(): void {
    this.loading = true;
    this.actividadService.listarActividades().subscribe({
      next: (data: any) => {
        this.actividades = data;
        this.actividadesFiltradas = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar actividades:', error);
        this.loading = false;
        alert('Error al cargar las actividades');
      }
    });
  }

  buscarActividad(): void {
    if (!this.searchTerm.trim()) {
      this.actividadesFiltradas = this.actividades;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.actividadesFiltradas = this.actividades.filter(a =>
      a.nombre.toLowerCase().includes(term) ||
      a.categoria.toLowerCase().includes(term) ||
      a.lugar.toLowerCase().includes(term) ||
      a.estado.toLowerCase().includes(term)
    );
  }

  nuevaActividad(): void {
    this.actividadIdEditar = null;
    this.modalAbierto = true;
  }

  editarActividad(id: number): void {
    this.actividadIdEditar = id;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.actividadIdEditar = null;
  }

  onActividadGuardada(): void {
    this.cargarActividades();
    this.cerrarModal();
  }

  cancelarActividad(id: number): void {
    const confirmar = confirm('¿Estás seguro de cancelar esta actividad?');
    
    if (!confirmar) return;

    this.actividadService.cancelarActividad(id).subscribe({
      next: () => {
        alert('Actividad cancelada correctamente');
        this.cargarActividades();
      },
      error: (error: any) => {
        console.error('Error al cancelar actividad:', error);
        alert('Error al cancelar la actividad');
      }
    });
  }

  eliminarActividad(id: number): void {
    const confirmar = confirm('¿Estás seguro de eliminar esta actividad? Esta acción no se puede deshacer.');
    
    if (!confirmar) return;

    this.actividadService.eliminarActividad(id).subscribe({
      next: () => {
        alert('Actividad eliminada correctamente');
        this.cargarActividades();
      },
      error: (error: any) => {
        console.error('Error al eliminar actividad:', error);
        alert('Error al eliminar la actividad');
      }
    });
  }

  getEstadoBadgeClass(estado: string): string {
    switch(estado) {
      case 'PENDIENTE': return 'badge-pendiente';
      case 'EN_PROGRESO': return 'badge-progreso';
      case 'COMPLETADA': return 'badge-completada';
      case 'CANCELADA': return 'badge-cancelada';
      default: return '';
    }
  }
}