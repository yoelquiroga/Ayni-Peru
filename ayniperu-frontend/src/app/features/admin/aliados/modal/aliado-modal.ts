import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AliadoService } from '../../../../core/services/aliado.service';

@Component({
  selector: 'app-aliado-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './aliado-modal.html',
  styleUrls: ['./aliado-modal.scss']
})
export class AliadoModalComponent implements OnInit, OnChanges {
  @Input() isOpen: boolean = false;
  @Input() aliadoId: number | null = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() aliadoGuardado = new EventEmitter<void>();

  aliadoForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  modoEdicion: boolean = false;

  constructor(
    private fb: FormBuilder,
    private aliadoService: AliadoService
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.errorMessage = '';
      if (this.aliadoId) {
        this.modoEdicion = true;
        this.cargarAliado();
      } else {
        this.modoEdicion = false;
        this.resetearFormulario();
      }
    }
  }

  private inicializarFormulario(): void {
    this.aliadoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(200)]],
      logoUrl: ['', [Validators.required]],
      sitioWeb: ['']
    });
  }

  private cargarAliado(): void {
    if (!this.aliadoId) return;

    this.loading = true;
    this.errorMessage = '';

    this.aliadoService.obtenerAliado(this.aliadoId).subscribe({
      next: (aliado: any) => {
        this.aliadoForm.patchValue({
          nombre: aliado.nombre || '',
          logoUrl: aliado.logoUrl || '',
          sitioWeb: aliado.sitioWeb || ''
        });
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar aliado:', error);
        this.errorMessage = 'Error al cargar los datos del aliado';
        this.loading = false;
      }
    });
  }

  private resetearFormulario(): void {
    this.aliadoForm.reset();
    this.errorMessage = '';
  }

  cerrar(): void {
    this.closeModal.emit();
    this.resetearFormulario();
  }

  guardar(): void {
    if (this.aliadoForm.invalid) {
      Object.keys(this.aliadoForm.controls).forEach(key => {
        this.aliadoForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const datos = this.aliadoForm.value;

    if (this.aliadoId) {
      this.aliadoService.actualizarAliado(this.aliadoId, datos).subscribe({
        next: () => {
          this.loading = false;
          this.aliadoGuardado.emit();
        },
        error: (error: any) => {
          console.error('Error al actualizar aliado:', error);
          this.errorMessage = error.error?.message || 'Error al actualizar el aliado';
          this.loading = false;
        }
      });
    } else {
      this.aliadoService.crearAliado(datos).subscribe({
        next: () => {
          this.loading = false;
          this.aliadoGuardado.emit();
        },
        error: (error: any) => {
          console.error('Error al crear aliado:', error);
          this.errorMessage = error.error?.message || 'Error al crear el aliado';
          this.loading = false;
        }
      });
    }
  }

  get nombreInvalido(): boolean {
    const control = this.aliadoForm.get('nombre');
    return !!(control?.invalid && control?.touched);
  }

  get logoUrlInvalido(): boolean {
    const control = this.aliadoForm.get('logoUrl');
    return !!(control?.invalid && control?.touched);
  }
}