export interface InscripcionResponseDTO {
  id: number;
  fechaInscripcion: Date;
  estado: string;
  asistio: boolean;
  calificacion?: number;
  comentario?: string;
  voluntarioId: number;
  voluntarioNombre: string;
  actividadId: number;
  actividadNombre: string;
}