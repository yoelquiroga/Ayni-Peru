import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AliadoService {
  private adminUrl = `${environment.apiUrl}/admin/aliados`;
  private publicUrl = `${environment.apiUrl}/aliados`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // ENDPOINT PÚBLICO (sin autenticación)
  listarAliadosActivos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.publicUrl}/activos`);
  }

  // ENDPOINTS ADMIN (con autenticación)
  listarAliados(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl, { headers: this.getHeaders() });
  }

  obtenerAliado(id: number): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/${id}`, { headers: this.getHeaders() });
  }

  crearAliado(datos: any): Observable<any> {
    return this.http.post<any>(this.adminUrl, datos, { headers: this.getHeaders() });
  }

  actualizarAliado(id: number, datos: any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/${id}`, datos, { headers: this.getHeaders() });
  }

  eliminarAliado(id: number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/${id}`, { headers: this.getHeaders() });
  }
}