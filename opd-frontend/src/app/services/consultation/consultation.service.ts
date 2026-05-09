import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { PaginatedResponse } from '../patient/patient.service';

export interface ConsultationRequestDTO {
  appointmentId: number;
  bloodPressure: string;
  temperature: string;
  notes: string;
}

export interface ConsultationResponseDTO {
  id: number;
  appointment: any;
  bloodPressure: string;
  temperature: string;
  notes: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConsultationService {
  private apiUrl = 'http://localhost:8080/api/consultations';

  constructor(private http: HttpClient) { }

  saveConsultation(request: ConsultationRequestDTO): Observable<ConsultationResponseDTO> {
    return this.http.post<ConsultationResponseDTO>(this.apiUrl, request);
  }

  getPatientConsultations(patientId: number, page: number = 0, size: number = 10): Observable<PaginatedResponse<ConsultationResponseDTO>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('size', size.toString());
    return this.http.get<PaginatedResponse<ConsultationResponseDTO>>(`${this.apiUrl}/patient/${patientId}`, { params });
  }
}
