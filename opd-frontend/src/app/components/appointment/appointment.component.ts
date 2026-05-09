import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment/appointment.service';
import { DoctorService } from '../../services/doctor/doctor.service';

@Component({
  selector: 'app-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container mt-4">
      <h2>Appointment Booking</h2>
      
      <!-- Booking Form -->
      <div class="card mb-4 shadow-sm border-0">
        <div class="card-header bg-success text-white fw-semibold">Book New Appointment</div>
        <div class="card-body">
          <form (ngSubmit)="book()">
            <div class="row">
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Patient ID</label>
                <input type="number" class="form-control bg-light" [(ngModel)]="newAppointment.patientId" name="patientId" required>
              </div>
              <div class="col-md-3 mb-3">
                <label class="form-label small fw-bold text-muted">Doctor</label>
                <select class="form-select bg-light" [(ngModel)]="newAppointment.doctorId" name="doctorId" required>
                  <option value="" disabled>Select Doctor</option>
                  <option *ngFor="let doc of doctors" [value]="doc.id">{{ doc.name }} ({{doc.specialization}})</option>
                </select>
              </div>
              <div class="col-md-4 mb-3">
                <label class="form-label small fw-bold text-muted">Date & Time</label>
                <input type="datetime-local" class="form-control bg-light" [(ngModel)]="newAppointment.appointmentTime" name="appointmentTime" required>
              </div>
              <div class="col-md-2 d-flex align-items-end mb-3">
                <button type="submit" class="btn btn-success w-100 fw-semibold shadow-sm">Book</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Today's Appointments -->
      <h5 class="fw-bold mt-4 mb-3">Today's Appointments</h5>
      <div class="table-responsive shadow-sm rounded">
        <table class="table table-hover align-middle mb-0 border">
          <thead class="table-light">
            <tr>
              <th class="text-muted small fw-semibold">ID</th>
              <th class="text-muted small fw-semibold">TIME</th>
              <th class="text-muted small fw-semibold">PATIENT</th>
              <th class="text-muted small fw-semibold">DOCTOR</th>
              <th class="text-muted small fw-semibold">STATUS</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let apt of todayAppointments">
              <td class="fw-bold">#{{ apt.id }}</td>
              <td>{{ apt.appointmentTime | date:'shortTime' }}</td>
              <td>{{ apt.patient.name }}</td>
              <td>Dr. {{ apt.doctor.name }}</td>
              <td>
                <span class="badge" 
                      [ngClass]="{'bg-warning': apt.status === 'SCHEDULED', 'bg-success': apt.status === 'COMPLETED'}">
                  {{ apt.status }}
                </span>
              </td>
            </tr>
            <tr *ngIf="todayAppointments.length === 0">
              <td colspan="5" class="text-center py-4 text-muted">No appointments scheduled for today.</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class AppointmentComponent implements OnInit {
  doctors: any[] = [];
  todayAppointments: any[] = [];

  newAppointment: any = {
    patientId: null,
    doctorId: '',
    appointmentTime: ''
  };

  constructor(
    private appointmentService: AppointmentService,
    private doctorService: DoctorService,
    private cdr: ChangeDetectorRef
  ) { }

  ngOnInit() {
    this.loadDoctors();
    this.loadTodayAppointments();
  }

  loadDoctors() {
    this.doctorService.getDoctors().subscribe({
      next: (res) => {
        this.doctors = res;
        this.cdr.detectChanges(); // FORCE UI UPDATE
      },
      error: (err) => console.error(err)
    });
  }

  loadTodayAppointments() {
    this.appointmentService.getTodaysAppointments(0, 50).subscribe({
      next: (res: any) => {
        if (Array.isArray(res)) {
          this.todayAppointments = res;
        } else if (res && res.content) {
          this.todayAppointments = res.content;
        } else {
          this.todayAppointments = res || [];
        }
        this.cdr.detectChanges(); // FORCE UI UPDATE
      },
      error: (err) => console.error(err)
    });
  }

  book() {
    if (!this.newAppointment.patientId || !this.newAppointment.doctorId || !this.newAppointment.appointmentTime) return;

    this.appointmentService.bookAppointment(this.newAppointment).subscribe({
      next: () => {
        this.newAppointment = { patientId: null, doctorId: '', appointmentTime: '' };
        this.loadTodayAppointments();
      },
      error: (err) => alert('Failed to book appointment. Check if Patient ID exists.')
    });
  }
}