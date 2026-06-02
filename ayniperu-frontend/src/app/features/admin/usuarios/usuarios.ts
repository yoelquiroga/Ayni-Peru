import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UsuarioService } from '../../../core/services/usuario.service';
import { UsuarioModalComponent } from './modal/usuario-modal';

interface Usuario {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
  habilidades?: string;
  disponible: boolean;
  fechaRegistro: string | Date;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule, UsuarioModalComponent],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.scss']
})
export class UsuariosComponent implements OnInit {
  usuarios: any[] = [];
  usuariosFiltrados: any[] = [];
  searchTerm: string = '';
  loading: boolean = false;
  
  modalAbierto: boolean = false;
  usuarioIdEditar: number | null = null;

  constructor(private usuarioService: UsuarioService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.loading = true;
    this.usuarioService.listarUsuarios().subscribe({
      next: (data: any) => {
        console.log('📋 Usuarios cargados:', data);
        this.usuarios = data;
        this.usuariosFiltrados = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.loading = false;
        alert('Error al cargar los usuarios');
      }
    });
  }

  buscarUsuario(): void {
    if (!this.searchTerm.trim()) {
      this.usuariosFiltrados = this.usuarios;
      return;
    }

    const term = this.searchTerm.toLowerCase();
    this.usuariosFiltrados = this.usuarios.filter(u =>
      u.nombre.toLowerCase().includes(term) ||
      u.apellido.toLowerCase().includes(term) ||
      u.dni.includes(term) ||
      u.email.toLowerCase().includes(term)
    );
  }

  editarUsuario(id: number): void {
    this.usuarioIdEditar = id;
    this.modalAbierto = true;
  }

  cerrarModal(): void {
    this.modalAbierto = false;
    this.usuarioIdEditar = null;
  }

  onUsuarioGuardado(): void {
    this.cargarUsuarios();
    this.cerrarModal();
  }

  toggleDisponibilidad(id: number): void {
    console.log('=== TOGGLE DISPONIBILIDAD ===');
    console.log('ID recibido:', id);
    
    const usuario = this.usuarios.find(u => u.id === id);
    if (!usuario) {
      console.error('❌ Usuario no encontrado con ID:', id);
      return;
    }

    console.log('Usuario encontrado:', usuario);
    console.log('Estado actual (disponible):', usuario.disponible);
    console.log('Nuevo estado a enviar:', !usuario.disponible);

    const accion = usuario.disponible ? 'desactivar' : 'activar';
    const confirmar = confirm(`¿Estás seguro de ${accion} este usuario?`);
    
    if (!confirmar) {
      console.log('❌ Acción cancelada por el usuario');
      return;
    }

    console.log('✅ Llamando al servicio toggleDisponibilidad...');
    this.usuarioService.toggleDisponibilidad(id, !usuario.disponible).subscribe({
      next: (response) => {
        console.log('✅ Respuesta exitosa del servidor:', response);
        this.cargarUsuarios();
      },
      error: (error) => {
        console.error('❌ ERROR COMPLETO:', error);
        console.error('Status code:', error.status);
        console.error('Error message:', error.message);
        console.error('Error body:', error.error);
        alert('Error al cambiar el estado del usuario: ' + (error.error?.error || error.message));
      }
    });
  }
}