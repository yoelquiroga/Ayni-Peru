export interface VoluntarioPerfilDTO {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  email: string;
  telefono: string;
  direccion: string;
  habilidades: string;
  experiencia: string;
  disponible: boolean;
  fechaRegistro: string;
}

export interface VoluntarioUpdateDTO {
  habilidades?: string;
  experiencia?: string;
  disponible?: boolean;
}

export interface VoluntarioCardDTO {
  nombre: string;
  apellido: string;
  habilidades: string;
}