import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { InscripcionService } from '../../../core/services/inscripcion.service';
import { InscripcionResponseDTO } from '../../../core/models/inscripcion.model';

@Component({
  selector: 'app-mis-actividades',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './mis-actividades.html',
  styleUrl: './mis-actividades.scss'
})
export class MisActividadesComponent implements OnInit {
  actividades: InscripcionResponseDTO[] = [];
  actividadesFiltradas: InscripcionResponseDTO[] = [];
  loading = true;
  errorMessage = '';
  filtroActivo: string = 'TODAS';
  showFeedbackModal = false;
  feedbackForm!: FormGroup;
  inscripcionSeleccionada: InscripcionResponseDTO | null = null;

  filtros = [
    { value: 'TODAS', label: 'Todas', icon: 'list' },
    { value: 'INSCRITO', label: 'Inscritas', icon: 'bookmark' },
    { value: 'COMPLETADO', label: 'Completadas', icon: 'check-circle' },
    { value: 'CANCELADO', label: 'Canceladas', icon: 'x-circle' }
  ];

  constructor(
    private fb: FormBuilder,
    private inscripcionService: InscripcionService
  ) {
    this.initFeedbackForm();
  }

  ngOnInit(): void {
    this.cargarActividades();
  }

  private initFeedbackForm(): void {
    this.feedbackForm = this.fb.group({
      calificacion: ['', [Validators.required, Validators.min(1), Validators.max(5)]],
      comentario: ['', [Validators.maxLength(500)]]
    });
  }

  cargarActividades(): void {
    this.loading = true;
    this.inscripcionService.obtenerMisInscripciones().subscribe({
      next: (data) => {
        this.actividades = data;
        this.aplicarFiltro(this.filtroActivo);
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar actividades:', error);
        this.errorMessage = 'No se pudieron cargar tus actividades';
        this.loading = false;
      }
    });
  }

  cambiarFiltro(filtro: string): void {
    this.filtroActivo = filtro;
    this.aplicarFiltro(filtro);
  }

  private aplicarFiltro(filtro: string): void {
    if (filtro === 'TODAS') {
      this.actividadesFiltradas = [...this.actividades];
    } else {
      this.actividadesFiltradas = this.actividades.filter(a => a.estado === filtro);
    }
  }

  abrirModalFeedback(inscripcion: InscripcionResponseDTO): void {
    this.inscripcionSeleccionada = inscripcion;
    this.feedbackForm.patchValue({
      calificacion: inscripcion.calificacion || '',
      comentario: inscripcion.comentario || ''
    });
    this.showFeedbackModal = true;
  }

  cerrarModalFeedback(): void {
    this.showFeedbackModal = false;
    this.inscripcionSeleccionada = null;
    this.feedbackForm.reset();
  }

  enviarFeedback(): void {
    if (this.feedbackForm.invalid || !this.inscripcionSeleccionada) {
      Object.keys(this.feedbackForm.controls).forEach(key => {
        this.feedbackForm.get(key)?.markAsTouched();
      });
      return;
    }

    const feedbackData = {
      calificacion: this.feedbackForm.value.calificacion,
      comentario: this.feedbackForm.value.comentario || ''
    };

    this.inscripcionService.dejarFeedback(this.inscripcionSeleccionada.id, feedbackData).subscribe({
      next: (response) => {
        console.log('Feedback enviado:', response);
        this.cerrarModalFeedback();
        this.cargarActividades(); // Recargar lista
      },
      error: (error) => {
        console.error('Error al enviar feedback:', error);
        this.errorMessage = error.error?.message || 'Error al enviar el feedback';
      }
    });
  }

  getEstadoBadgeClass(estado: string): string {
    switch (estado) {
      case 'INSCRITO': return 'badge-inscrito';
      case 'COMPLETADO': return 'badge-completado';
      case 'CANCELADO': return 'badge-cancelado';
      default: return 'badge-default';
    }
  }

  getEstadoLabel(estado: string): string {
    switch (estado) {
      case 'INSCRITO': return 'Inscrito';
      case 'COMPLETADO': return 'Completado';
      case 'CANCELADO': return 'Cancelado';
      default: return estado;
    }
  }

  puedeDejarFeedback(inscripcion: InscripcionResponseDTO): boolean {
    return inscripcion.estado === 'COMPLETADO' && inscripcion.asistio && !inscripcion.calificacion;
  }

  yaDejoFeedback(inscripcion: InscripcionResponseDTO): boolean {
    return !!inscripcion.calificacion;
  }

  // Helpers de validación
  isFieldInvalid(fieldName: string): boolean {
    const field = this.feedbackForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.feedbackForm.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Este campo es obligatorio';
    }
    if (field?.hasError('min')) {
      return 'La calificación debe ser al menos 1';
    }
    if (field?.hasError('max')) {
      return 'La calificación debe ser máximo 5';
    }
    if (field?.hasError('maxLength')) {
      return `Máximo ${field.errors?.['maxLength'].requiredLength} caracteres`;
    }
    return '';
  }

  // Rating stars
  setRating(rating: number): void {
    this.feedbackForm.patchValue({ calificacion: rating });
  }

  getRatingArray(): number[] {
    return [1, 2, 3, 4, 5];
  }

  isRatingSelected(rating: number): boolean {
    return this.feedbackForm.get('calificacion')?.value >= rating;
  }
  getCountByFiltro(filtro: string): number {
    if (filtro === 'TODAS') {
      return this.actividades.length;
    }
    return this.actividades.filter(a => a.estado === filtro).length;
  }
}
