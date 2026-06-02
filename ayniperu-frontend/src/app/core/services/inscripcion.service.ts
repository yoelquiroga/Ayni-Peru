import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { InscripcionResponseDTO } from '../models/inscripcion.model';

@Injectable({
  providedIn: 'root'
})
export class InscripcionService {
  private apiUrl = `${environment.apiUrl}/inscripciones`;

  constructor(private http: HttpClient) {}

  inscribirse(actividadId: number): Observable<InscripcionResponseDTO> {
    const params = new HttpParams().set('actividadId', actividadId.toString());
    return this.http.post<InscripcionResponseDTO>(`${this.apiUrl}/inscribirse`, null, { params });
  }

  obtenerMisInscripciones(): Observable<InscripcionResponseDTO[]> {
    return this.http.get<InscripcionResponseDTO[]>(`${this.apiUrl}/mis-inscripciones`);
  }

  verificarInscripcion(actividadId: number): Observable<boolean> {
    const params = new HttpParams().set('actividadId', actividadId.toString());
    return this.http.get<boolean>(`${this.apiUrl}/verificar-inscripcion`, { params });
  }

  dejarFeedback(inscripcionId: number, feedback: any): Observable<InscripcionResponseDTO> {
    return this.http.put<InscripcionResponseDTO>(`${this.apiUrl}/${inscripcionId}/feedback`, feedback);
  }
}