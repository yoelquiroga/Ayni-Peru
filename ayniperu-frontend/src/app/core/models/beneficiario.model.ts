export interface Beneficiario {
  id?: number;
  nombre: string;
  apellido: string;
  dni: string;
  telefono?: string;
  direccion: string;
  necesidades: string;
  motivo?: string;
  atendido: boolean;
  imagenUrl: string;
  fechaRegistro?: Date;
}

export interface BeneficiarioCardDTO {
  id: number;
  nombre: string;
  apellido: string;
  necesidades: string;
  direccion: string;
  imagenUrl: string;
}