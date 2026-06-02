import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { BeneficiarioService } from '../../../../core/services/beneficiario.service';

@Component({
  selector: 'app-beneficiario-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './beneficiario-modal.html',
  styleUrls: ['./beneficiario-modal.scss']
})
export class BeneficiarioModalComponent implements OnInit, OnChanges {
  @Input() isOpen: boolean = false;
  @Input() beneficiarioId: number | null = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() beneficiarioGuardado = new EventEmitter<void>();

  beneficiarioForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  modoEdicion: boolean = false;

  constructor(
    private fb: FormBuilder,
    private beneficiarioService: BeneficiarioService
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.errorMessage = '';
      if (this.beneficiarioId) {
        console.log('🔄 Modo edición activado para beneficiario ID:', this.beneficiarioId);
        this.modoEdicion = true;
        this.cargarBeneficiario();
      } else {
        console.log('➕ Modo creación activado');
        this.modoEdicion = false;
        this.resetearFormulario();
      }
    }
  }

  private inicializarFormulario(): void {
    this.beneficiarioForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      apellido: ['', [Validators.required, Validators.maxLength(50)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      telefono: ['', [Validators.maxLength(15)]],
      direccion: ['', [Validators.required, Validators.maxLength(200)]],
      necesidades: ['', [Validators.required, Validators.maxLength(200)]],
      motivo: ['', [Validators.maxLength(1000)]],
      imagenUrl: [''],
      atendido: [false]
    });
  }

  private cargarBeneficiario(): void {
    if (!this.beneficiarioId) return;

    console.log('📥 Cargando beneficiario ID:', this.beneficiarioId);
    this.loading = true;
    this.errorMessage = '';

    this.beneficiarioService.obtenerBeneficiario(this.beneficiarioId).subscribe({
      next: (beneficiario: any) => {
        console.log('✅ Beneficiario cargado:', beneficiario);
        this.beneficiarioForm.patchValue({
          nombre: beneficiario.nombre || '',
          apellido: beneficiario.apellido || '',
          dni: beneficiario.dni || '',
          telefono: beneficiario.telefono || '',
          direccion: beneficiario.direccion || '',
          necesidades: beneficiario.necesidades || '',
          motivo: beneficiario.motivo || '',
          imagenUrl: beneficiario.imagenUrl || '',
          atendido: beneficiario.atendido !== undefined ? beneficiario.atendido : false
        });
        this.loading = false;
      },
      error: (error: any) => {
        console.error('❌ Error al cargar beneficiario:', error);
        this.errorMessage = 'Error al cargar los datos del beneficiario';
        this.loading = false;
      }
    });
  }

  private resetearFormulario(): void {
    this.beneficiarioForm.reset({
      atendido: false
    });
    this.errorMessage = '';
  }

  cerrar(): void {
    this.closeModal.emit();
    this.resetearFormulario();
  }

  guardar(): void {
    console.log('=== GUARDAR BENEFICIARIO ===');
    console.log('Modo edición:', this.modoEdicion);
    console.log('ID de beneficiario:', this.beneficiarioId);
    
    if (this.beneficiarioForm.invalid) {
      console.log('❌ Formulario inválido');
      Object.keys(this.beneficiarioForm.controls).forEach(key => {
        this.beneficiarioForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const datos = this.beneficiarioForm.value;
    console.log('📝 Datos del formulario:', datos);

    if (this.beneficiarioId) {
      console.log('✅ Actualizando beneficiario ID:', this.beneficiarioId);
      this.beneficiarioService.actualizarBeneficiario(this.beneficiarioId, datos).subscribe({
        next: (response) => {
          console.log('✅ Beneficiario actualizado exitosamente:', response);
          this.loading = false;
          this.beneficiarioGuardado.emit();
        },
        error: (error: any) => {
          console.error('❌ Error al actualizar beneficiario:', error);
          console.error('Status:', error.status);
          console.error('Error body:', error.error);
          this.errorMessage = error.error?.message || 'Error al actualizar el beneficiario';
          this.loading = false;
        }
      });
    } else {
      console.log('✅ Creando nuevo beneficiario');
      this.beneficiarioService.crearBeneficiario(datos).subscribe({
        next: (response) => {
          console.log('✅ Beneficiario creado exitosamente:', response);
          this.loading = false;
          this.beneficiarioGuardado.emit();
        },
        error: (error: any) => {
          console.error('❌ Error al crear beneficiario:', error);
          console.error('Status:', error.status);
          console.error('Error body:', error.error);
          this.errorMessage = error.error?.message || 'Error al crear el beneficiario';
          this.loading = false;
        }
      });
    }
  }

  get nombreInvalido(): boolean {
    const control = this.beneficiarioForm.get('nombre');
    return !!(control?.invalid && control?.touched);
  }

  get apellidoInvalido(): boolean {
    const control = this.beneficiarioForm.get('apellido');
    return !!(control?.invalid && control?.touched);
  }

  get dniInvalido(): boolean {
    const control = this.beneficiarioForm.get('dni');
    return !!(control?.invalid && control?.touched);
  }

  get direccionInvalida(): boolean {
    const control = this.beneficiarioForm.get('direccion');
    return !!(control?.invalid && control?.touched);
  }

  get necesidadesInvalidas(): boolean {
    const control = this.beneficiarioForm.get('necesidades');
    return !!(control?.invalid && control?.touched);
  }
}