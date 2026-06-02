import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { Router } from '@angular/router';
import { BeneficiarioService } from '../../core/services/beneficiario.service';

@Component({
  selector: 'app-donar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './donar.html',
  styleUrls: ['./donar.scss']
})
export class DonarComponent implements OnInit {
  beneficiarios: any[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  constructor(
    private beneficiarioService: BeneficiarioService,
    private router: Router,
    private location: Location
  ) {}

  ngOnInit(): void {
    this.cargarBeneficiarios();
  }

  cargarBeneficiarios(): void {
    this.loading = true;
    this.errorMessage = '';
    
    this.beneficiarioService.listarBeneficiariosActivos().subscribe({
      next: (data: any) => {
        this.beneficiarios = data;
        this.loading = false;
      },
      error: (error: any) => {
        console.error('Error al cargar beneficiarios:', error);
        this.errorMessage = 'No se pudieron cargar los beneficiarios. Por favor, intenta de nuevo.';
        this.loading = false;
      }
    });
  }

  verDetalle(id: number): void {
    this.router.navigate(['/donar', id]);
  }

  volver(): void {
    this.location.back();
  }
}