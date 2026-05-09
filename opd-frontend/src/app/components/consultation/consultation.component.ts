import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsultationService, ConsultationRequestDTO, ConsultationResponseDTO } from '../../services/consultation/consultation.service';

@Component({
  selector: 'app-consultation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <h2>Consultation Management</h2>
      
      <!-- Consultation Form -->
      <div class="card mb-4 shadow-sm border-0">
        <div class="card-header bg-info text-white fw-semibold">Add Consultation Record</div>
        <div class="card-body">
          <form (ngSubmit)="saveConsultation()">
            <div class="row">
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Appointment ID</label>
                <input type="number" class="form-control bg-light" [(ngModel)]="newConsultation.appointmentId" name="appointmentId" required>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Blood Pressure</label>
                <input type="text" class="form-control bg-light" placeholder="e.g. 120/80" [(ngModel)]="newConsultation.bloodPressure" name="bloodPressure" required>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Temperature</label>
                <input type="text" class="form-control bg-light" placeholder="e.g. 98.6 F" [(ngModel)]="newConsultation.temperature" name="temperature" required>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Notes</label>
                <textarea class="form-control bg-light" rows="1" [(ngModel)]="newConsultation.notes" name="notes" required></textarea>
              </div>
            </div>
            <div class="d-flex justify-content-end">
              <button type="submit" class="btn btn-info text-white fw-semibold shadow-sm px-4">Save Consultation</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Search & List Consultations -->
      <div class="d-flex mb-3 gap-2 align-items-end">
        <div>
          <label class="form-label small fw-bold text-muted mb-1">Search by Patient ID</label>
          <input type="number" class="form-control" placeholder="Patient ID" [(ngModel)]="searchPatientId">
        </div>
        <button class="btn btn-outline-primary" (click)="loadPatientConsultations()">Fetch Consultations</button>
      </div>

      <div class="table-responsive shadow-sm rounded">
        <table class="table table-hover align-middle mb-0 border bg-white">
          <thead class="table-light">
            <tr>
              <th class="text-muted small fw-semibold">ID</th>
              <th class="text-muted small fw-semibold">APPT TIME</th>
              <th class="text-muted small fw-semibold">PATIENT</th>
              <th class="text-muted small fw-semibold">BP</th>
              <th class="text-muted small fw-semibold">TEMP</th>
              <th class="text-muted small fw-semibold">NOTES</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let cons of patientConsultations">
              <td class="fw-bold">#{{ cons.id }}</td>
              <td>{{ cons.appointment?.appointmentTime | date:'short' }}</td>
              <td>{{ cons.appointment?.patient?.name }}</td>
              <td>{{ cons.bloodPressure }}</td>
              <td>{{ cons.temperature }}</td>
              <td>{{ cons.notes }}</td>
            </tr>
            <tr *ngIf="patientConsultations.length === 0">
              <td colspan="6" class="text-center py-4 text-muted">No consultations found. Enter Patient ID to search.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <nav *ngIf="totalPages > 0" class="d-flex justify-content-between align-items-center mt-3">
        <div class="text-muted small">
          Showing {{ patientConsultations.length }} of {{ totalElements }} consultations
        </div>
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" [class.disabled]="currentPage === 0">
            <button class="page-link" (click)="onPageChange(currentPage - 1)">Previous</button>
          </li>
          <li class="page-item" *ngFor="let p of [].constructor(totalPages); let i = index" [class.active]="i === currentPage">
            <button class="page-link" (click)="onPageChange(i)">{{ i + 1 }}</button>
          </li>
          <li class="page-item" [class.disabled]="currentPage === totalPages - 1">
            <button class="page-link" (click)="onPageChange(currentPage + 1)">Next</button>
          </li>
        </ul>
      </nav>
    </div>
  `
})
export class ConsultationComponent implements OnInit {
  newConsultation: ConsultationRequestDTO = {
    appointmentId: 0,
    bloodPressure: '',
    temperature: '',
    notes: ''
  };

  searchPatientId: number | null = null;
  patientConsultations: ConsultationResponseDTO[] = [];

  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;

  constructor(private consultationService: ConsultationService, private cdr: ChangeDetectorRef) { }

  ngOnInit() { }

  saveConsultation() {
    if (!this.newConsultation.appointmentId) return;

    this.consultationService.saveConsultation(this.newConsultation).subscribe({
      next: (res) => {
        alert('Consultation saved successfully');
        this.newConsultation = { appointmentId: 0, bloodPressure: '', temperature: '', notes: '' };
        if (this.searchPatientId) {
          this.loadPatientConsultations(this.currentPage);
        }
      },
      error: (err) => console.error('Error saving consultation', err)
    });
  }

  loadPatientConsultations(page: number = 0) {
    if (!this.searchPatientId) return;

    this.currentPage = page;
    this.consultationService.getPatientConsultations(this.searchPatientId, page, this.pageSize).subscribe({
      next: (res: any) => {
        if (Array.isArray(res)) {
          this.patientConsultations = res;
          this.totalPages = 1;
          this.totalElements = res.length;
        } else if (res && res.content) {
          this.patientConsultations = res.content;
          this.totalPages = res.totalPages || 1;
          this.totalElements = res.totalElements || res.content.length;
        } else {
          this.patientConsultations = res || [];
        }
        this.cdr.detectChanges(); // FORCE UI UPDATE
      },
      error: (err) => {
        console.error('Error fetching consultations', err);
        this.patientConsultations = [];
        this.totalPages = 0;
        this.totalElements = 0;
        this.cdr.detectChanges(); // FORCE UI UPDATE
      }
    });
  }

  onPageChange(newPage: number) {
    if (newPage >= 0 && newPage < this.totalPages) {
      this.loadPatientConsultations(newPage);
    }
  }
}