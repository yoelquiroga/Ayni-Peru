import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ActividadService } from '../../../core/services/actividad.service';
import { InscripcionService } from '../../../core/services/inscripcion.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './detalle.html',
  styleUrls: ['./detalle.scss']
})
export class DetalleComponent implements OnInit {
  actividad: any = null;
  loading = true;
  errorMessage = '';
  inscribiendo = false;
  isAuthenticated = false;
  yaInscrito = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private actividadService: ActividadService,
    private inscripcionService: InscripcionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.cargarActividad(id);
  }

  cargarActividad(id: number): void {
    this.loading = true;
    // CORREGIDO: Usar obtenerActividadPublica en lugar de obtenerActividad
    this.actividadService.obtenerActividadPublica(id).subscribe({
      next: (data: any) => {
        this.actividad = data;
        this.loading = false;
        
        // Verificar si ya está inscrito
        if (this.isAuthenticated) {
          this.verificarInscripcion(id);
        }
      },
      error: (error: any) => {
        console.error('Error al cargar actividad:', error);
        this.errorMessage = 'No se pudo cargar la actividad';
        this.loading = false;
      }
    });
  }

  verificarInscripcion(actividadId: number): void {
    this.inscripcionService.verificarInscripcion(actividadId).subscribe({
      next: (inscrito: boolean) => {
        this.yaInscrito = inscrito;
      },
      error: (error: any) => {
        console.error('Error al verificar inscripción:', error);
      }
    });
  }

  inscribirse(): void {
    if (!this.isAuthenticated) {
      alert('Debes iniciar sesión para inscribirte');
      return;
    }

    if (this.yaInscrito) {
      alert('Ya estás inscrito en esta actividad');
      return;
    }

    this.inscribiendo = true;
    this.inscripcionService.inscribirse(this.actividad.id).subscribe({
      next: (response: any) => {
        alert('¡Inscripción exitosa!');
        this.yaInscrito = true;
        this.cargarActividad(this.actividad.id); // Recargar para actualizar la lista
        this.inscribiendo = false;
      },
      error: (error: any) => {
        console.error('Error al inscribirse:', error);
        alert(error.error?.message || 'No se pudo completar la inscripción');
        this.inscribiendo = false;
      }
    });
  }

  volver(): void {
    this.router.navigate(['/actividades']);
  }

  getEstadoClass(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'estado-pendiente';
      case 'EN_PROGRESO': return 'estado-progreso';
      case 'COMPLETADA': return 'estado-completada';
      case 'CANCELADA': return 'estado-cancelada';
      default: return '';
    }
  }

  getEstadoTexto(estado: string): string {
    switch (estado) {
      case 'PENDIENTE': return 'Próximamente';
      case 'EN_PROGRESO': return 'En Progreso';
      case 'COMPLETADA': return 'Completada';
      case 'CANCELADA': return 'Cancelada';
      default: return estado;
    }
  }

  getIniciales(nombre: string, apellido: string): string {
    return (nombre.charAt(0) + apellido.charAt(0)).toUpperCase();
  }
}