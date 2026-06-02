export interface Usuario {
  id: number;
  username: string;
  password?: string;
  nombre: string;
  apellido: string;
  email: string;
  telefono?: string;
  direccion?: string;
  distrito?: string;
  rol: 'ADMIN' | 'VOLUNTARIO';
  activo: boolean;
  fechaRegistro?: Date;
  
  // Campos de Voluntario (solo si rol = VOLUNTARIO)
  dni?: string;
  habilidades?: string;
  experiencia?: string;
  disponible?: boolean;
}