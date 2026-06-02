import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';
import { UsuarioRegistroDTO } from '../../core/models/auth.model';

@Component({
  selector: 'app-modal-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './modal-register.html',
  styleUrls: ['./modal-register.scss']
})
export class ModalRegisterComponent implements OnInit {
  @Output() closeModal = new EventEmitter<void>();
  @Output() switchToLogin = new EventEmitter<void>();
  
  registerForm!: FormGroup;
  loading = false;
  errorMessage = '';
  passwordVisible = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.registerForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(4), Validators.maxLength(50)]],
      password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(100)]],
      nombre: ['', [Validators.required, Validators.maxLength(50)]],
      apellido: ['', [Validators.required, Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
      telefono: ['', [Validators.maxLength(15)]],
      direccion: ['', [Validators.maxLength(200)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/), Validators.maxLength(8)]]
    });
  }

  get f() {
    return this.registerForm.controls;
  }

  togglePasswordVisibility(): void {
    this.passwordVisible = !this.passwordVisible;
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      Object.keys(this.registerForm.controls).forEach(key => {
        this.registerForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const usuarioRegistro: UsuarioRegistroDTO = this.registerForm.value;

    this.authService.register(usuarioRegistro).subscribe({
      next: (response) => {
        console.log('Registro exitoso', response);
        this.closeModal.emit();
        this.registerForm.reset();
      },
      error: (error) => {
        console.error('Error en registro', error);
        this.errorMessage = error.error?.message || 'Error al registrar usuario. Intenta nuevamente.';
        this.loading = false;
      },
      complete: () => {
        this.loading = false;
      }
    });
  }

  close(): void {
    this.closeModal.emit();
  }

  goToLogin(): void {
    this.switchToLogin.emit();
  }
  getPasswordStrength(): string {
    const password = this.f['password'].value;
    if (!password) return '';
    
    let strength = 0;
    
    // Verificar longitud
    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    
    // Verificar mayúsculas
    if (/[A-Z]/.test(password)) strength++;
    
    // Verificar números
    if (/[0-9]/.test(password)) strength++;
    
    // Verificar caracteres especiales
    if (/[^A-Za-z0-9]/.test(password)) strength++;
    
    if (strength <= 2) return 'weak';
    if (strength <= 3) return 'medium';
    return 'strong';
  }

  getPasswordStrengthText(): string {
    const strength = this.getPasswordStrength();
    switch (strength) {
      case 'weak': return 'Débil';
      case 'medium': return 'Media';
      case 'strong': return 'Fuerte';
      default: return '';
    }
  }
}