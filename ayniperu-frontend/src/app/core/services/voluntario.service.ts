import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { VoluntarioPerfilDTO, VoluntarioUpdateDTO } from '../models/voluntario.model';

@Injectable({
  providedIn: 'root'
})
export class VoluntarioService {
  private apiUrl = `${environment.apiUrl}/voluntario`;

  constructor(private http: HttpClient) {}

  obtenerPerfil(): Observable<VoluntarioPerfilDTO> {
    return this.http.get<VoluntarioPerfilDTO>(`${this.apiUrl}/perfil`);
  }

  actualizarPerfil(updateData: VoluntarioUpdateDTO): Observable<VoluntarioPerfilDTO> {
    return this.http.put<VoluntarioPerfilDTO>(`${this.apiUrl}/perfil`, updateData);
  }

  obtenerMisActividades(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/mis-actividades`);
  }

  cambiarPassword(passwordActual: string, passwordNueva: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/cambiar-password`, {
      passwordActual,
      passwordNueva
    });
  }
}