import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthService } from './auth.service';
import { Case } from '../models/case.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  private apiUrl = 'http://localhost:8080/api/dashboard';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getDashboardMetrics(): Observable<any> {
    return this.http.get(`${this.apiUrl}/metrics`, { headers: this.getHeaders() });
  }

  getRecentCases(): Observable<Case[]> {
    return this.http.get<Case[]>(`${this.apiUrl}/recent-cases`, { headers: this.getHeaders() });
  }
}