import { Component, EventEmitter, Input, Output, OnInit, OnChanges, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActividadService } from '../../../../core/services/actividad.service';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

interface Categoria {
  value: string;
  label: string;
  icon: SafeHtml;
}

@Component({
  selector: 'app-actividad-modal',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './actividad-modal.html',
  styleUrls: ['./actividad-modal.scss']
})
export class ActividadModalComponent implements OnInit, OnChanges {
  @Input() isOpen: boolean = false;
  @Input() actividadId: number | null = null;
  @Output() closeModal = new EventEmitter<void>();
  @Output() actividadGuardada = new EventEmitter<void>();

  actividadForm!: FormGroup;
  loading: boolean = false;
  errorMessage: string = '';
  modoEdicion: boolean = false;

  categorias: Categoria[] = [];

  estados: string[] = [
    'PENDIENTE',
    'EN_PROGRESO',
    'COMPLETADA',
    'CANCELADA'
  ];

  constructor(
    private fb: FormBuilder,
    private actividadService: ActividadService,
    private sanitizer: DomSanitizer
  ) {
    this.inicializarCategorias();
  }

  private inicializarCategorias(): void {
    const iconos = {
      'Limpieza': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 8L3 16l7 4 9-15z"></path><path d="M10 16V8"></path><path d="M16 8v8"></path></svg>',
      'Educación': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>',
      'Salud': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"></path></svg>',
      'Donación': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
      'Construcción': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>',
      'Alimentación': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 8h1a4 4 0 0 1 0 8h-1"></path><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"></path><line x1="6" y1="1" x2="6" y2="4"></line><line x1="10" y1="1" x2="10" y2="4"></line><line x1="14" y1="1" x2="14" y2="4"></line></svg>',
      'Medio Ambiente': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path><path d="M2 12h20"></path></svg>',
      'Otro': '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>'
    };

    this.categorias = [
      { value: 'Limpieza', label: 'Limpieza', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Limpieza']) },
      { value: 'Educación', label: 'Educación', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Educación']) },
      { value: 'Salud', label: 'Salud', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Salud']) },
      { value: 'Donación', label: 'Donación', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Donación']) },
      { value: 'Construcción', label: 'Construcción', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Construcción']) },
      { value: 'Alimentación', label: 'Alimentación', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Alimentación']) },
      { value: 'Medio Ambiente', label: 'Medio Ambiente', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Medio Ambiente']) },
      { value: 'Otro', label: 'Otro', icon: this.sanitizer.bypassSecurityTrustHtml(iconos['Otro']) }
    ];
  }

  ngOnInit(): void {
    this.inicializarFormulario();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['isOpen'] && this.isOpen) {
      this.errorMessage = '';
      if (this.actividadId) {
        console.log('🔄 Modo edición activado para ID:', this.actividadId);
        this.modoEdicion = true;
        this.cargarActividad();
      } else {
        console.log('➕ Modo creación activado');
        this.modoEdicion = false;
        this.resetearFormulario();
      }
    }
  }

  private inicializarFormulario(): void {
    this.actividadForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.maxLength(100)]],
      descripcion: ['', [Validators.maxLength(500)]],
      categoria: ['', [Validators.required]],
      fecha: ['', [Validators.required]],
      horaInicio: ['', [Validators.required]],
      horaFin: ['', [Validators.required]],
      lugar: ['', [Validators.required, Validators.maxLength(200)]],
      imagenUrl: [''],
      cuposTotales: ['', [Validators.required, Validators.min(1)]],
      estado: ['PENDIENTE']
    });
  }

  seleccionarCategoria(value: string): void {
    this.actividadForm.patchValue({ categoria: value });
  }

  private cargarActividad(): void {
    if (!this.actividadId) return;

    console.log('📥 Cargando actividad ID:', this.actividadId);
    this.loading = true;
    this.actividadService.obtenerActividad(this.actividadId).subscribe({
      next: (actividad: any) => {
        console.log('✅ Actividad cargada:', actividad);
        this.actividadForm.patchValue({
          nombre: actividad.nombre,
          descripcion: actividad.descripcion,
          categoria: actividad.categoria,
          fecha: actividad.fecha,
          horaInicio: actividad.horaInicio,
          horaFin: actividad.horaFin,
          lugar: actividad.lugar,
          imagenUrl: actividad.imagenUrl,
          cuposTotales: actividad.cuposTotales,
          estado: actividad.estado
        });
        this.loading = false;
      },
      error: (error) => {
        console.error('❌ Error al cargar actividad:', error);
        this.errorMessage = 'Error al cargar los datos de la actividad';
        this.loading = false;
      }
    });
  }

  private resetearFormulario(): void {
    this.actividadForm.reset({
      nombre: '',
      descripcion: '',
      categoria: '',
      fecha: '',
      horaInicio: '',
      horaFin: '',
      lugar: '',
      imagenUrl: '',
      cuposTotales: '',
      estado: 'PENDIENTE'
    });
  }

  guardar(): void {
    console.log('=== GUARDAR ACTIVIDAD ===');
    console.log('Modo edición:', this.modoEdicion);
    console.log('ID de actividad:', this.actividadId);
    
    if (this.actividadForm.invalid) {
      console.log('❌ Formulario inválido');
      Object.keys(this.actividadForm.controls).forEach(key => {
        this.actividadForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.loading = true;
    this.errorMessage = '';

    const formData = this.actividadForm.value;
    console.log('📝 Datos del formulario:', formData);

    if (this.modoEdicion && this.actividadId) {
      console.log('✅ Actualizando actividad ID:', this.actividadId);
      this.actividadService.actualizarActividad(this.actividadId, formData).subscribe({
        next: (response) => {
          console.log('✅ Actividad actualizada exitosamente:', response);
          this.loading = false;
          this.actividadGuardada.emit();
          this.cerrar();
        },
        error: (error) => {
          console.error('❌ Error al actualizar actividad:', error);
          console.error('Status:', error.status);
          console.error('Error body:', error.error);
          this.errorMessage = 'Error al actualizar la actividad: ' + (error.error?.message || error.message);
          this.loading = false;
        }
      });
    } else {
      console.log('✅ Creando nueva actividad');
      this.actividadService.crearActividad(formData).subscribe({
        next: (response) => {
          console.log('✅ Actividad creada exitosamente:', response);
          this.loading = false;
          this.actividadGuardada.emit();
          this.cerrar();
        },
        error: (error) => {
          console.error('❌ Error al crear actividad:', error);
          console.error('Status:', error.status);
          console.error('Error body:', error.error);
          this.errorMessage = 'Error al crear la actividad: ' + (error.error?.message || error.message);
          this.loading = false;
        }
      });
    }
  }

  cerrar(): void {
    this.closeModal.emit();
    this.resetearFormulario();
    this.errorMessage = '';
  }

  // Getters para validaciones
  get nombreInvalido(): boolean {
    const control = this.actividadForm.get('nombre');
    return !!(control && control.invalid && control.touched);
  }

  get categoriaInvalida(): boolean {
    const control = this.actividadForm.get('categoria');
    return !!(control && control.invalid && control.touched);
  }

  get fechaInvalida(): boolean {
    const control = this.actividadForm.get('fecha');
    return !!(control && control.invalid && control.touched);
  }

  get horaInicioInvalida(): boolean {
    const control = this.actividadForm.get('horaInicio');
    return !!(control && control.invalid && control.touched);
  }

  get horaFinInvalida(): boolean {
    const control = this.actividadForm.get('horaFin');
    return !!(control && control.invalid && control.touched);
  }

  get lugarInvalido(): boolean {
    const control = this.actividadForm.get('lugar');
    return !!(control && control.invalid && control.touched);
  }

  get cuposTotalesInvalido(): boolean {
    const control = this.actividadForm.get('cuposTotales');
    return !!(control && control.invalid && control.touched);
  }
}