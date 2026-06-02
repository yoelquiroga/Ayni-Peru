import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';
import { UsuarioService } from '../../../core/services/usuario.service';

@Component({
  selector: 'app-configuracion',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './configuracion.html',
  styleUrl: './configuracion.scss'
})
export class ConfiguracionComponent implements OnInit {
  perfilForm!: FormGroup;
  passwordForm!: FormGroup;
  
  currentUser: any = null;
  loading = false;
  successMessage = '';
  errorMessage = '';
  
  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private usuarioService: UsuarioService
  ) {
    this.initForms();
  }

  ngOnInit(): void {
    this.authService.currentUser.subscribe(user => {
      if (user) {
        console.log('👤 Usuario actual cargado:', user);
        this.currentUser = user;
        this.loadUserData();
      }
    });
  }

  initForms(): void {
    this.perfilForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      apellido: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^[0-9+\s-]+$/)]]
    });

    this.passwordForm = this.fb.group({
      passwordActual: ['', [Validators.required, Validators.minLength(6)]],
      passwordNueva: ['', [Validators.required, Validators.minLength(6)]],
      passwordConfirmar: ['', [Validators.required, Validators.minLength(6)]]
    }, { validators: this.passwordsMatch });
  }

  loadUserData(): void {
    if (this.currentUser) {
      this.perfilForm.patchValue({
        nombre: this.currentUser.nombre || '',
        apellido: this.currentUser.apellido || '',
        email: this.currentUser.email || '',
        telefono: this.currentUser.telefono || ''
      });
    }
  }

  guardarCambios(): void {
    console.log('=== GUARDAR PERFIL ADMINISTRADOR ===');
    console.log('Usuario actual:', this.currentUser);
    
    if (this.perfilForm.invalid) {
      console.log('❌ Formulario inválido');
      Object.keys(this.perfilForm.controls).forEach(key => {
        this.perfilForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const updateData = {
      ...this.perfilForm.value,
      id: this.currentUser.id
    };
    console.log('📝 Datos a enviar:', updateData);

    this.usuarioService.actualizarPerfil(updateData).subscribe({
      next: (response) => {
        console.log('✅ Perfil actualizado exitosamente:', response);
        this.successMessage = 'Perfil actualizado exitosamente';
        this.loading = false;
        
        this.authService.updateCurrentUser({
          ...this.currentUser,
          ...this.perfilForm.value
        });
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('❌ Error al actualizar perfil:', error);
        console.error('Status:', error.status);
        console.error('Error body:', error.error);
        this.errorMessage = error.error?.message || 'Error al actualizar el perfil';
        this.loading = false;
      }
    });
  }

  cambiarPassword(): void {
    console.log('=== CAMBIAR CONTRASEÑA ADMINISTRADOR ===');
    
    if (this.passwordForm.invalid) {
      console.log('❌ Formulario de contraseña inválido');
      Object.keys(this.passwordForm.controls).forEach(key => {
        this.passwordForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';
    this.successMessage = '';

    const passwordData = {
      passwordActual: this.passwordForm.value.passwordActual,
      passwordNueva: this.passwordForm.value.passwordNueva
    };
    console.log('🔐 Cambiando contraseña...');

    this.usuarioService.cambiarPassword(passwordData).subscribe({
      next: (response) => {
        console.log('✅ Contraseña actualizada exitosamente:', response);
        this.successMessage = 'Contraseña actualizada exitosamente';
        this.loading = false;
        this.passwordForm.reset();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('❌ Error al cambiar contraseña:', error);
        console.error('Status:', error.status);
        console.error('Error body:', error.error);
        this.errorMessage = error.error?.message || 'Error al cambiar la contraseña. Verifica que la contraseña actual sea correcta.';
        this.loading = false;
      }
    });
  }

  passwordsMatch(group: any): { [key: string]: boolean } | null {
    const nueva = group.get('passwordNueva')?.value;
    const confirmar = group.get('passwordConfirmar')?.value;
    
    if (nueva && confirmar && nueva !== confirmar) {
      return { passwordsMismatch: true };
    }
    return null;
  }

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
    if (field?.hasError('email')) {
      return 'Email inválido';
    }
    if (field?.hasError('pattern')) {
      return 'Formato inválido';
    }
    if (field?.hasError('minLength')) {
      return `Mínimo ${field.errors?.['minLength'].requiredLength} caracteres`;
    }
    if (field?.hasError('maxLength')) {
      return `Máximo ${field.errors?.['maxLength'].requiredLength} caracteres`;
    }
    return '';
  }

  getPasswordMismatchError(): boolean {
    return !!(this.passwordForm.hasError('passwordsMismatch') && 
             this.passwordForm.get('passwordConfirmar')?.touched);
  }
}