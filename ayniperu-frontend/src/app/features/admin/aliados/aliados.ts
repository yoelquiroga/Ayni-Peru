import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AliadoService } from '../../../core/services/aliado.service';
import { AliadoModalComponent } from './modal/aliado-modal';

@Component({
  selector: 'app-aliados',
  standalone: true,
  imports: [CommonModule, FormsModule, AliadoModalComponent],
  templateUrl: './aliados.html',
  styleUrls: ['./aliados.scss']
})
export class AliadosComponent implements OnInit {
  aliados: any[] = [];
  aliadosFiltrados: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  
  modalAbierto: boolean = false;
  aliadoIdEditar: number | null = null;

  constructor(private aliadoService: AliadoService) {}

  ngOnInit(): void {
    this.cargarAliados();
  }

  cargarAliados(): void {
    this.loading = true;
    this.aliadoService.listarAliados().subscribe({
      next: (data: any) => {
        this.aliados = data;
        this.aliadosFiltrados = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar aliados:', error);
        this.loading = false;
        alert('Error al cargar los aliados');
      }
    });
  }

  buscarAliado(): void {
    if (!this.searchTerm.trim()) {
      this.aliadosFiltrados = this.aliados;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.aliadosFiltrados = this.aliados.filter(a =>
      a.nombre.toLowerCase().includes(term) ||
      a.sector.toLowerCase().includes(term) ||
      a.contacto.toLowerCase().includes(term)
    );
  }

  nuevoAliado(): void {
    this.aliadoIdEditar = null;
    this.modalAbierto = true;
  }

  editarAliado(id: number): void {
    this.aliadoIdEditar = id;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.aliadoIdEditar = null;
  }

  onAliadoGuardado(): void {
    this.cargarAliados();
    this.cerrarModal();
  }
  contarActivos(): number {
    return this.aliados.filter(a => a.activo).length;
  }

  contarInactivos(): number {
    return this.aliados.filter(a => !a.activo).length;
  }

  eliminarAliado(id: number): void {
    const confirmar = confirm('¿Estás seguro de eliminar este aliado? Esta acción no se puede deshacer.');
    
    if (!confirmar) return;

    this.aliadoService.eliminarAliado(id).subscribe({
      next: () => {
        alert('Aliado eliminado correctamente');
        this.cargarAliados();
      },
      error: (error: any) => {
        console.error('Error al eliminar aliado:', error);
        alert('Error al eliminar el aliado');
      }
    });
  }
}