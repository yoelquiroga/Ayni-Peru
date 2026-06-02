import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ModalLoginComponent } from '../modal-login/modal-login';
import { ModalRegisterComponent } from '../modal-register/modal-register';
import { AuthService } from '../../core/services/auth.service';
import { AuthResponse } from '../../core/models/auth.model';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, ModalLoginComponent, ModalRegisterComponent],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  showLoginModal = false;
  showRegisterModal = false;
  isAuthenticated = false;
  currentUser: AuthResponse | null = null;
  private subscription: any;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Suscribirse a los cambios del usuario
    this.subscription = this.authService.currentUser.subscribe(user => {
      this.currentUser = user;
      this.isAuthenticated = !!user;
    });
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  get isAdmin(): boolean {
    return this.currentUser?.rol === 'ADMIN';
  }

  get isVoluntario(): boolean {
    return this.currentUser?.rol === 'VOLUNTARIO';
  }

  get userName(): string {
    return this.currentUser?.username || '';
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  openLoginModal(): void {
    this.showLoginModal = true;
  }

  closeLoginModal(): void {
    this.showLoginModal = false;
  }

  openRegisterModal(): void {
    this.showRegisterModal = true;
  }

  closeRegisterModal(): void {
    this.showRegisterModal = false;
  }

  switchToLogin(): void {
    this.showRegisterModal = false;
    this.showLoginModal = true;
  }

  switchToRegister(): void {
    this.showLoginModal = false;
    this.showRegisterModal = true;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}