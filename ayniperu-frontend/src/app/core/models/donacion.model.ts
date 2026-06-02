export interface DonacionCreateDTO {
  tipo: string;
  cantidad: number;
  unidad: string;
  descripcion?: string;
  metodoPago?: string;
  beneficiarioId: number;
}

export interface DonacionResponseDTO {
  id: number;
  tipo: string;
  cantidad: number;
  unidad: string;
  descripcion?: string;
  metodoPago?: string;
  fechaDonacion: Date;
  voluntarioId: number;
  voluntarioNombre: string;
  beneficiarioId: number;
  beneficiarioNombre: string;
}