import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BeneficiarioService } from '../../../core/services/beneficiario.service';
import { DonacionService } from '../../../core/services/donacion.service';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-detalle-beneficiario',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './detalle-beneficiario.html',
  styleUrls: ['./detalle-beneficiario.scss']
})
export class DetalleBeneficiarioComponent implements OnInit {
  beneficiario: any = null;
  loading: boolean = false;
  errorMessage: string = '';
  enviando: boolean = false;
  isAuthenticated: boolean = false;
  
  donacion = {
    tipo: '',
    cantidad: 0,
    unidad: '',
    descripcion: '',
    metodoPago: ''
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private beneficiarioService: BeneficiarioService,
    private donacionService: DonacionService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.isAuthenticated = this.authService.isAuthenticated();
    
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.cargarBeneficiario(+id);
    }
  }

  cargarBeneficiario(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    
    // ✅ CAMBIO AQUÍ: Usar obtenerBeneficiarioPublico en lugar de obtenerBeneficiario
    this.beneficiarioService.obtenerBeneficiarioPublico(id).subscribe({
      next: (data: any) => {
        this.beneficiario = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar beneficiario:', error);
        this.errorMessage = 'No se pudo cargar la información del beneficiario.';
        this.loading = false;
      }
    });
  }

  enviarDonacion(): void {
    if (!this.isAuthenticated) {
      alert('Debes iniciar sesión para hacer una donación');
      this.router.navigate(['/'], { fragment: 'login' });
      return;
    }

    if (!this.beneficiario) return;
    
    this.enviando = true;
    
    const donacionData = {
      tipo: this.donacion.tipo,
      cantidad: this.donacion.cantidad,
      unidad: this.donacion.unidad,
      descripcion: this.donacion.descripcion,
      metodoPago: this.donacion.tipo === 'Dinero' ? this.donacion.metodoPago : null,
      beneficiarioId: this.beneficiario.id
    };

    this.donacionService.crearDonacion(donacionData).subscribe({
      next: () => {
        alert('¡Donación registrada exitosamente! Gracias por tu generosidad. 🎉');
        this.router.navigate(['/mis-donaciones']);
      },
      error: (error: any) => {
        console.error('Error al registrar donación:', error);
        alert('Error al registrar la donación. Por favor, intenta nuevamente.');
        this.enviando = false;
      }
    });
  }

  volver(): void {
    this.location.back();
  }
}