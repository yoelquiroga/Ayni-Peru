import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DonacionService {
  private apiUrl = `${environment.apiUrl}/donaciones`;
  private adminUrl = `${environment.apiUrl}/admin/donaciones`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // ========== MÉTODOS ADMIN ==========
  listarDonaciones(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl, { headers: this.getHeaders() });
  }

  // ========== MÉTODOS VOLUNTARIO ==========
  crearDonacion(donacion: any): Observable<any> {
    return this.http.post<any>(this.apiUrl, donacion, { headers: this.getHeaders() });
  }

  obtenerMisDonaciones(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/mis-donaciones`, { headers: this.getHeaders() });
  }
}