import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService, Patient, PaginatedResponse } from '../../services/patient/patient.service';

@Component({
  selector: 'app-patient',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <h2>Patient Management</h2>
      
      <div class="card mb-4 shadow-sm">
        <div class="card-header bg-primary text-white">Register New Patient</div>
        <div class="card-body">
          <form (ngSubmit)="registerPatient()">
            <div class="row">
              <div class="col-md-3 mb-3">
                <input type="text" class="form-control" placeholder="Name" [(ngModel)]="newPatient.name" name="name" required>
              </div>
              <div class="col-md-3 mb-3">
                <select class="form-control" [(ngModel)]="newPatient.gender" name="gender">
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              </div>
              <div class="col-md-3 mb-3">
                <input type="number" class="form-control" placeholder="Age" [(ngModel)]="newPatient.age" name="age" required>
              </div>
              <div class="col-md-3 mb-3">
                <input type="text" class="form-control" placeholder="Phone" [(ngModel)]="newPatient.phoneNumber" name="phone" required>
              </div>
            </div>
            <button type="submit" class="btn btn-primary">Register Patient</button>
          </form>
        </div>
      </div>

      <!-- Search & List -->
      <div class="d-flex mb-3 gap-2">
        <input type="text" class="form-control w-25" placeholder="Search name or phone..." [(ngModel)]="searchQuery">
        <button class="btn btn-outline-secondary" (click)="search()">Search</button>
        <button class="btn btn-outline-secondary" (click)="loadPatients()">Clear</button>
      </div>

      <div class="table-responsive">
        <table class="table table-bordered table-striped align-middle">
          <thead class="table-dark">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Gender</th>
              <th>Age</th>
              <th>Phone</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let p of patients">
              <td>{{ p.id }}</td>
              <td>{{ p.name }}</td>
              <td>{{ p.gender }}</td>
              <td>{{ p.age }}</td>
              <td>{{ p.phoneNumber }}</td>
            </tr>
            <tr *ngIf="patients.length === 0">
              <td colspan="5" class="text-center py-4 text-muted">No patients found.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Pagination Controls -->
      <nav *ngIf="totalPages > 0" class="d-flex justify-content-between align-items-center mt-3">
        <div class="text-muted">
          Showing {{ patients.length }} of {{ totalElements }} patients
        </div>
        <ul class="pagination mb-0">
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
export class PatientComponent implements OnInit {
  patients: Patient[] = [];
  searchQuery: string = '';
  newPatient: Patient = { name: '', gender: '', age: 0, phoneNumber: '' };

  // Pagination state
  currentPage: number = 0;
  pageSize: number = 10;
  totalPages: number = 0;
  totalElements: number = 0;

  constructor(private patientService: PatientService) { }

  ngOnInit() {
    this.loadPatients();
  }

  loadPatients(page: number = 0) {
    this.currentPage = page;
    this.patientService.getPatients(page, this.pageSize).subscribe({
      next: (res: any) => {
        console.log('Backend response (getPatients):', res);
        if (Array.isArray(res)) {
          this.patients = res;
          this.totalPages = 1;
          this.totalElements = res.length;
        } else if (res && res.content) {
          this.patients = res.content;
          this.totalPages = res.totalPages || 1;
          this.totalElements = res.totalElements || res.content.length;
        } else {
          this.patients = res || [];
        }
      },
      error: (err) => console.error('Error loading patients', err)
    });
  }

  search(page: number = 0) {
    if (!this.searchQuery) {
      this.loadPatients(page);
      return;
    }
    this.currentPage = page;
    this.patientService.searchPatients(this.searchQuery, page, this.pageSize).subscribe({
      next: (res: any) => {
        console.log('Backend response (searchPatients):', res);
        if (Array.isArray(res)) {
          this.patients = res;
          this.totalPages = 1;
          this.totalElements = res.length;
        } else if (res && res.content) {
          this.patients = res.content;
          this.totalPages = res.totalPages || 1;
          this.totalElements = res.totalElements || res.content.length;
        } else {
          this.patients = res || [];
        }
      },
      error: (err) => console.error('Error searching patients', err)
    });
  }

  onPageChange(newPage: number) {
    if (newPage >= 0 && newPage < this.totalPages) {
      if (this.searchQuery) {
        this.search(newPage);
      } else {
        this.loadPatients(newPage);
      }
    }
  }

  registerPatient() {
    if (!this.newPatient.name || !this.newPatient.age) return;
    this.patientService.createPatient(this.newPatient).subscribe({
      next: () => {
        this.newPatient = { name: '', gender: '', age: 0, phoneNumber: '' };
        this.loadPatients(this.currentPage);
      },
      error: (err) => console.error('Error registering patient', err)
    });
  }
}
