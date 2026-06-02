import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ActividadService } from '../../core/services/actividad.service';
import { AliadoService } from '../../core/services/aliado.service';
import { ActividadResumenDTO } from '../../core/models/actividad.model';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  title = 'AyniPerú - Conectando corazones, transformando comunidades';
  actividades: ActividadResumenDTO[] = [];
  actividadesFiltradas: ActividadResumenDTO[] = [];
  categoriaSeleccionada: string = 'Todos';
  
  categorias: string[] = ['Todos', 'Limpieza', 'Distribución', 'Educación', 'Salud', 'Medio Ambiente'];

  // Partners/Aliados - ahora se cargan desde la BD
  partners: any[] = [];

  // Slider
  currentSlide: number = 0;
  slideWidth: number = 100;
  partnersPerSlide: number = 4;

  // Banner Carrusel
  bannerImages: string[] = [
    'https://res.cloudinary.com/dwkhnxmbz/image/upload/v1779620711/99c1e8ad8b0eb2a1d33a1fee7ec05725_vaulgy.jpg',
    'https://res.cloudinary.com/dwkhnxmbz/image/upload/v1779620704/vitaly-gariev-ciUuGGd1OKo-unsplash_zs8rtq.jpg',
    'https://res.cloudinary.com/dwkhnxmbz/image/upload/v1779621103/shelby-murphy-figueroa-fGF3E0pOdII-unsplash_ybzdpc.png'
  ];
  bannerIndex: number = 0;
  private bannerInterval: any;

  get maxSlides(): number {
    return Math.max(0, Math.ceil(this.partners.length / this.partnersPerSlide) - 1);
  }

  get slideIndicators(): number[] {
    const slides = this.maxSlides + 1;
    return Array(slides).fill(0).map((_, i) => i);
  }

  constructor(
    private actividadService: ActividadService,
    private aliadoService: AliadoService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cargarActividades();
    this.cargarAliados();
    this.startBannerAutoplay();
  }

  ngOnDestroy(): void {
    this.stopBannerAutoplay();
  }

  startBannerAutoplay(): void {
    this.bannerInterval = setInterval(() => {
      this.bannerIndex = (this.bannerIndex + 1) % this.bannerImages.length;
    }, 4000);
  }

  stopBannerAutoplay(): void {
    if (this.bannerInterval) {
      clearInterval(this.bannerInterval);
    }
  }

  goToBanner(index: number): void {
    this.bannerIndex = index;
    this.stopBannerAutoplay();
    this.startBannerAutoplay();
  }

  cargarActividades(): void {
    this.actividadService.listarActividadesActivas().subscribe({
      next: (data) => {
        this.actividades = data;
        this.actividadesFiltradas = data;
      },
      error: (error) => {
        console.error('Error al cargar actividades:', error);
      }
    });
  }

  cargarAliados(): void {
    this.aliadoService.listarAliadosActivos().subscribe({
      next: (data) => {
        this.partners = data;
      },
      error: (error) => {
        console.error('Error al cargar aliados:', error);
        // Si hay error, mostrar un mensaje o mantener array vacío
        this.partners = [];
      }
    });
  }

  filtrarPorCategoria(categoria: string): void {
    this.categoriaSeleccionada = categoria;
    if (categoria === 'Todos') {
      this.actividadesFiltradas = this.actividades;
    } else {
      this.actividadesFiltradas = this.actividades.filter(
        act => act.categoria === categoria
      );
    }
  }

  // Validar login antes de ver actividades
  verActividades(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/actividades']);
    } else {
      alert('Debes iniciar sesión para ver las actividades');
    }
  }

  // Validar login antes de donar
  irADonar(): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/beneficiarios']);
    } else {
      alert('Debes iniciar sesión para hacer una donación');
    }
  }

  // Validar login antes de inscribirse
  inscribirseActividad(actividadId: number): void {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/actividades', actividadId]);
    } else {
      alert('Debes iniciar sesión para inscribirte en una actividad');
    }
  }

  // Slider de partners
  prevSlide(): void {
    if (this.currentSlide > 0) {
      this.currentSlide--;
    }
  }

  nextSlide(): void {
    if (this.currentSlide < this.maxSlides) {
      this.currentSlide++;
    }
  }

  goToSlide(index: number): void {
    this.currentSlide = index;
  }
}