import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BeneficiarioService } from '../../../core/services/beneficiario.service';
import { BeneficiarioModalComponent } from './modal/beneficiario-modal';

@Component({
  selector: 'app-beneficiarios',
  standalone: true,
  imports: [CommonModule, FormsModule, BeneficiarioModalComponent],
  templateUrl: './beneficiarios.html',
  styleUrls: ['./beneficiarios.scss']
})
export class BeneficiariosComponent implements OnInit {
  beneficiarios: any[] = [];
  beneficiariosFiltrados: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  
  // Propiedades para el modal
  modalAbierto: boolean = false;
  beneficiarioIdEditar: number | null = null;

  constructor(private beneficiarioService: BeneficiarioService) {}

  ngOnInit(): void {
    this.cargarBeneficiarios();
  }

  cargarBeneficiarios(): void {
    this.loading = true;
    this.beneficiarioService.listarBeneficiarios().subscribe({
      next: (data: any) => {
        this.beneficiarios = data;
        this.beneficiariosFiltrados = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar beneficiarios:', error);
        this.loading = false;
        alert('Error al cargar los beneficiarios');
      }
    });
  }

  buscarBeneficiario(): void {
    if (!this.searchTerm.trim()) {
      this.beneficiariosFiltrados = this.beneficiarios;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.beneficiariosFiltrados = this.beneficiarios.filter(b =>
      b.nombre.toLowerCase().includes(term) ||
      b.apellido.toLowerCase().includes(term) ||
      b.dni.includes(term) ||
      b.direccion.toLowerCase().includes(term) ||
      b.necesidades.toLowerCase().includes(term)
    );
  }

  nuevoBeneficiario(): void {
    this.beneficiarioIdEditar = null;
    this.modalAbierto = true;
  }

  editarBeneficiario(id: number): void {
    this.beneficiarioIdEditar = id;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.beneficiarioIdEditar = null;
  }

  onBeneficiarioGuardado(): void {
    this.cargarBeneficiarios();
    this.cerrarModal();
  }

  toggleAtendido(id: number): void {
    const beneficiario = this.beneficiarios.find(b => b.id === id);
    if (!beneficiario) return;

    const accion = beneficiario.atendido ? 'marcar como no atendido' : 'marcar como atendido';
    const confirmar = confirm(`¿Estás seguro de ${accion} este beneficiario?`);
    
    if (!confirmar) return;

    this.beneficiarioService.toggleAtendido(id, !beneficiario.atendido).subscribe({
      next: () => {
        this.cargarBeneficiarios();
      },
      error: (error: any) => {
        console.error('Error al cambiar estado:', error);
        alert('Error al cambiar el estado del beneficiario');
      }
    });
  }

  eliminarBeneficiario(id: number): void {
    const confirmar = confirm('¿Estás seguro de eliminar este beneficiario? Esta acción no se puede deshacer.');
    
    if (!confirmar) return;

    this.beneficiarioService.eliminarBeneficiario(id).subscribe({
      next: () => {
        alert('Beneficiario eliminado correctamente');
        this.cargarBeneficiarios();
      },
      error: (error: any) => {
        console.error('Error al eliminar beneficiario:', error);
        alert('Error al eliminar el beneficiario');
      }
    });
  }
}