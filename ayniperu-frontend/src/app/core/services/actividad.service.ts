import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ActividadService {
  private apiUrl = 'http://localhost:8080/api/actividades';
  private adminUrl = 'http://localhost:8080/api/admin/actividades';

  constructor(private http: HttpClient) {}

  // ========== MÉTODOS PÚBLICOS ==========
  listarActividadesActivas(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  obtenerActividadPublica(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  // ========== MÉTODOS ADMIN ==========
  listarActividades(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl);
  }

  obtenerActividad(id: number): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/${id}`);
  }

  crearActividad(datos: any): Observable<any> {
    return this.http.post<any>(this.adminUrl, datos);
  }

  actualizarActividad(id: number, datos: any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/${id}`, datos);
  }

  cancelarActividad(id: number): Observable<any> {
    return this.http.patch<any>(`${this.adminUrl}/${id}/cancelar`, {});
  }

  eliminarActividad(id: number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/${id}`);
  }
}