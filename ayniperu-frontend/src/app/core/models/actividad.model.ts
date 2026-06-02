export interface Actividad {
  id?: number;
  nombre: string;
  descripcion?: string;
  categoria: string;
  fecha: string;
  horaInicio: string;
  horaFin: string;
  lugar: string;
  estado: 'PENDIENTE' | 'EN_PROGRESO' | 'COMPLETADA' | 'CANCELADA';
  imagenUrl: string;
  cuposTotales?: number;
  cuposDisponibles?: number;
  fechaCreacion?: Date;
}

export interface ActividadResumenDTO {
  id: number;
  nombre: string;
  fecha: string;
  lugar: string;
  categoria: string;
  estado: string;
  imagenUrl: string;
}

export interface ActividadCreateDTO {
  nombre: string;
  fecha: string;
  lugar: string;
  descripcion?: string;
  categoria: string;
  horaInicio: string;
  horaFin: string;
  imagenUrl: string;
  cuposTotales?: number;
  cuposDisponibles?: number;
}