import { Routes } from '@angular/router';
import { PatientComponent } from './components/patient/patient.component';
import { AppointmentComponent } from './components/appointment/appointment.component';
import { ConsultationComponent } from './components/consultation/consultation.component';

export const routes: Routes = [
  { path: 'patients', component: PatientComponent },
  { path: 'appointments', component: AppointmentComponent },
  { path: 'consultations', component: ConsultationComponent },
];
