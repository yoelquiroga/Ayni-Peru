import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BeneficiarioService {
  private adminUrl = 'http://localhost:8080/api/admin/beneficiarios';
  private publicUrl = 'http://localhost:8080/api/beneficiarios';

  constructor(private http: HttpClient) {}

  // ENDPOINTS PÚBLICOS (sin autenticación requerida, pero con token si existe)
  listarBeneficiariosActivos(): Observable<any[]> {
    return this.http.get<any[]>(`${this.publicUrl}/activos`);
  }

  obtenerBeneficiarioPublico(id: number): Observable<any> {
    return this.http.get<any>(`${this.publicUrl}/${id}`);
  }

  // ENDPOINTS ADMIN (con autenticación)
  listarBeneficiarios(): Observable<any[]> {
    return this.http.get<any[]>(this.adminUrl);
  }

  obtenerBeneficiario(id: number): Observable<any> {
    return this.http.get<any>(`${this.adminUrl}/${id}`);
  }

  crearBeneficiario(datos: any): Observable<any> {
    return this.http.post<any>(this.adminUrl, datos);
  }

  actualizarBeneficiario(id: number, datos: any): Observable<any> {
    return this.http.put<any>(`${this.adminUrl}/${id}`, datos);
  }

  toggleAtendido(id: number, atendido: boolean): Observable<any> {
    return this.http.patch<any>(
      `${this.adminUrl}/${id}/atendido`,
      { atendido }
    );
  }

  eliminarBeneficiario(id: number): Observable<any> {
    return this.http.delete<any>(`${this.adminUrl}/${id}`);
  }
}