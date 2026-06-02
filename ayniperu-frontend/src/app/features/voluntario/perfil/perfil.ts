import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { VoluntarioService } from '../../../core/services/voluntario.service';
import { AuthService } from '../../../core/services/auth.service';
import { VoluntarioPerfilDTO, VoluntarioUpdateDTO } from '../../../core/models/voluntario.model';

@Component({
  selector: 'app-perfil',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './perfil.html',
  styleUrl: './perfil.scss'
})
export class PerfilComponent implements OnInit {
  perfil: VoluntarioPerfilDTO | null = null;
  perfilForm!: FormGroup;
  passwordForm!: FormGroup;
  loading = true;
  errorMessage = '';
  successMessage = '';
  editMode = false;
  showPasswordModal = false;

  constructor(
    private fb: FormBuilder,
    private voluntarioService: VoluntarioService,
    private authService: AuthService
  ) {
    this.initForms();
  }

  ngOnInit(): void {
    this.cargarPerfil();
  }

  private initForms(): void {
    // Formulario de perfil
    this.perfilForm = this.fb.group({
      habilidades: ['', [Validators.maxLength(500)]],
      experiencia: ['', [Validators.maxLength(500)]],
      disponible: [true]
    });

    // Formulario de contraseÃ±a
    this.passwordForm = this.fb.group({
      passwordActual: ['', Validators.required],
      passwordNueva: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirmar: ['', Validators.required]
    }, {
      validators: this.passwordsMatch
    });
  }

  cargarPerfil(): void {
    this.loading = true;
    this.voluntarioService.obtenerPerfil().subscribe({
      next: (data: VoluntarioPerfilDTO) => {  // â† TIPO AGREGADO
        this.perfil = data;
        this.perfilForm.patchValue({
          habilidades: data.habilidades || '',
          experiencia: data.experiencia || '',
          disponible: data.disponible
        });
        this.loading = false;
      },
      error: (error: any) => {  // â† TIPO AGREGADO
        console.error('Error al cargar perfil:', error);
        this.errorMessage = 'No se pudo cargar tu perfil';
        this.loading = false;
      }
    });
  }

  toggleEditMode(): void {
    this.editMode = !this.editMode;
    if (!this.editMode) {
      // Cancelar: restaurar valores originales
      this.perfilForm.patchValue({
        habilidades: this.perfil?.habilidades || '',
        experiencia: this.perfil?.experiencia || '',
        disponible: this.perfil?.disponible
      });
      this.errorMessage = '';
      this.successMessage = '';
    }
  }

  guardarCambios(): void {
    if (this.perfilForm.invalid) {
      Object.keys(this.perfilForm.controls).forEach(key => {
        this.perfilForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const updateData: VoluntarioUpdateDTO = {
      habilidades: this.perfilForm.value.habilidades || null,
      experiencia: this.perfilForm.value.experiencia || null,
      disponible: this.perfilForm.value.disponible
    };

    this.voluntarioService.actualizarPerfil(updateData).subscribe({
      next: (data: VoluntarioPerfilDTO) => {  // â† TIPO AGREGADO
        this.perfil = data;
        this.successMessage = 'Â¡Perfil actualizado exitosamente!';
        this.editMode = false;
        this.loading = false;
        
        // Ocultar mensaje despuÃ©s de 3 segundos
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error: any) => {  // â† TIPO AGREGADO
        console.error('Error al actualizar perfil:', error);
        this.errorMessage = error.error?.message || 'Error al actualizar el perfil';
        this.loading = false;
      }
    });
  }

  abrirModalPassword(): void {
    this.showPasswordModal = true;
    this.passwordForm.reset();
  }

  cerrarModalPassword(): void {
    this.showPasswordModal = false;
    this.passwordForm.reset();
  }

  cambiarPassword(): void {
    console.log('=== INICIO cambiarPassword ===');
    if (this.passwordForm.invalid) {
      console.log('Formulario inválido');
      Object.keys(this.passwordForm.controls).forEach(key => {
        this.passwordForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    
    const { passwordActual, passwordNueva } = this.passwordForm.value;
    console.log('Llamando al servicio con:', { passwordActual: '***', passwordNueva: '***' });
    
    this.voluntarioService.cambiarPassword(passwordActual, passwordNueva).subscribe({
      next: (response) => {
        console.log('✅ Respuesta exitosa:', response);
        this.successMessage = 'Contraseña actualizada exitosamente';
        this.cerrarModalPassword();
        this.loading = false;
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('❌ Error al cambiar contraseña:', error);
        console.error('Error completo:', JSON.stringify(error, null, 2));
        this.errorMessage = error.error?.message || 'Error al cambiar la contraseña';
        this.loading = false;
      }
    });
  }

  // Validador personalizado para confirmar contraseÃ±a
  passwordsMatch(group: any): { [key: string]: boolean } | null {
    const nueva = group.get('passwordNueva')?.value;
    const confirmar = group.get('passwordConfirmar')?.value;
    
    if (nueva && confirmar && nueva !== confirmar) {
      return { passwordsMismatch: true };
    }
    return null;
  }

  // Helpers de validaciÃ³n
  isFieldInvalid(formName: string, fieldName: string): boolean {
    const form = formName === 'perfil' ? this.perfilForm : this.passwordForm;
    const field = form.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getErrorMessage(formName: string, fieldName: string): string {
    const form = formName === 'perfil' ? this.perfilForm : this.passwordForm;
    const field = form.get(fieldName);
    
    if (field?.hasError('required')) {
      return 'Este campo es obligatorio';
    }
    if (field?.hasError('maxLength')) {
      return `MÃ¡ximo ${field.errors?.['maxLength'].requiredLength} caracteres`;
    }
    if (field?.hasError('minLength')) {
      return `MÃ­nimo ${field.errors?.['minLength'].requiredLength} caracteres`;
    }
    return '';
  }

  getPasswordMismatchError(): boolean {
    return !!(this.passwordForm.hasError('passwordsMismatch') && 
             this.passwordForm.get('passwordConfirmar')?.touched);
  }
}