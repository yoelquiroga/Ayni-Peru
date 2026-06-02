import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UsuarioService {
  private apiUrl = 'http://localhost:8080/api/admin/usuarios';
  private perfilUrl = 'http://localhost:8080/api/admin/perfil';

  constructor(private http: HttpClient) {}

  listarUsuarios(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  obtenerUsuario(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  actualizarUsuario(id: number, datos: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, datos);
  }

  toggleDisponibilidad(id: number, disponible: boolean): Observable<any> {
    return this.http.patch<any>(
      `${this.apiUrl}/${id}/disponibilidad`, 
      { disponible }
    );
  }

  // Métodos para el perfil del administrador
  actualizarPerfil(datos: any): Observable<any> {
    return this.http.put<any>(`${this.perfilUrl}`, datos);
  }

  cambiarPassword(datos: { passwordActual: string, passwordNueva: string }): Observable<any> {
    return this.http.post<any>(`${this.perfilUrl}/cambiar-password`, datos);
  }
}