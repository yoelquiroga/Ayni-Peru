import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UsuarioService } from '../../../../core/services/usuario.service';

@Component({
  selector: 'app-usuario-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './usuario-modal.html',
  styleUrls: ['./usuario-modal.scss']
})
export class UsuarioModalComponent implements OnInit, OnChanges {
  @Input() isOpen: boolean = false;
  @Input() usuarioId: number | null = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() usuarioGuardado = new EventEmitter<void>();

  usuarioForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  modoEdicion: boolean = false;

  constructor(
    private fb: FormBuilder,
    private usuarioService: UsuarioService
  ) {}

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.errorMessage = '';
      if (this.usuarioId) {
        this.modoEdicion = true;
        this.cargarUsuario();
      } else {
        this.modoEdicion = false;
        this.resetearFormulario();
      }
    }
  }

  private inicializarFormulario(): void {
    this.usuarioForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      apellido: ['', [Validators.required, Validators.maxLength(50)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.maxLength(15)]],
      direccion: ['', [Validators.maxLength(200)]],
      habilidades: ['', [Validators.maxLength(500)]],
      experiencia: ['', [Validators.maxLength(500)]],
      disponible: [true]
    });
  }

  private cargarUsuario(): void {
    if (!this.usuarioId) return;

    this.loading = true;
    this.errorMessage = '';

    this.usuarioService.obtenerUsuario(this.usuarioId).subscribe({
      next: (usuario: any) => {
        this.usuarioForm.patchValue({
          nombre: usuario.nombre || '',
          apellido: usuario.apellido || '',
          dni: usuario.dni || '',
          email: usuario.email || '',
          telefono: usuario.telefono || '',
          direccion: usuario.direccion || '',
          habilidades: usuario.habilidades || '',
          experiencia: usuario.experiencia || '',
          disponible: usuario.disponible !== undefined ? usuario.disponible : true
        });
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar usuario:', error);
        this.errorMessage = 'Error al cargar los datos del usuario';
        this.loading = false;
      }
    });
  }

  private resetearFormulario(): void {
    this.usuarioForm.reset({
      disponible: true
    });
    this.errorMessage = '';
  }

  cerrar(): void {
    this.closeModal.emit();
    this.resetearFormulario();
  }

  guardar(): void {
    if (this.usuarioForm.invalid) {
      Object.keys(this.usuarioForm.controls).forEach(key => {
        this.usuarioForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const datos = this.usuarioForm.value;

    if (this.usuarioId) {
      // Modo edición
      this.usuarioService.actualizarUsuario(this.usuarioId, datos).subscribe({
        next: () => {
          this.loading = false;
          this.usuarioGuardado.emit();
        },
        error: (error: any) => {
          console.error('Error al actualizar usuario:', error);
          this.errorMessage = error.error?.message || 'Error al actualizar el usuario';
          this.loading = false;
        }
      });
    }
  }

  get nombreInvalido(): boolean {
    const control = this.usuarioForm.get('nombre');
    return !!(control?.invalid && control?.touched);
  }

  get apellidoInvalido(): boolean {
    const control = this.usuarioForm.get('apellido');
    return !!(control?.invalid && control?.touched);
  }

  get dniInvalido(): boolean {
    const control = this.usuarioForm.get('dni');
    return !!(control?.invalid && control?.touched);
  }

  get emailInvalido(): boolean {
    const control = this.usuarioForm.get('email');
    return !!(control?.invalid && control?.touched);
  }
}