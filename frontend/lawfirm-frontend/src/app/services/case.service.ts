import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Case } from '../models/case.model';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class CaseService {
  private apiUrl = 'http://localhost:8080/api/cases';

  constructor(private http: HttpClient, private authService: AuthService) {}

  private getHeaders(): HttpHeaders {
    const token = this.authService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  getAllCases(): Observable<Case[]> {
    return this.http.get<Case[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  getCaseById(id: number): Observable<Case> {
    return this.http.get<Case>(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  createCase(caseData: Case): Observable<Case> {
    return this.http.post<Case>(this.apiUrl, caseData, { headers: this.getHeaders() });
  }

  updateCase(id: number, caseData: Case): Observable<Case> {
    return this.http.put<Case>(`${this.apiUrl}/${id}`, caseData, { headers: this.getHeaders() });
  }

  deleteCase(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() });
  }

  assignCase(caseId: number, staffId: number): Observable<Case> {
    return this.http.put<Case>(`${this.apiUrl}/${caseId}/assign/${staffId}`, {}, { headers: this.getHeaders() });
  }

  getCasesByClient(clientId: number): Observable<Case[]> {
    return this.http.get<Case[]>(`${this.apiUrl}/client/${clientId}`, { headers: this.getHeaders() });
  }

  getCasesByStatus(status: string): Observable<Case[]> {
    return this.http.get<Case[]>(`${this.apiUrl}/status/${status}`, { headers: this.getHeaders() });
  }
}