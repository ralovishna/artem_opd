package com.artem.opd_backend.service.impl;

import com.artem.opd_backend.dto.AppointmentRequestDTO;
import com.artem.opd_backend.dto.AppointmentResponseDTO;
import com.artem.opd_backend.entity.Appointment;
import com.artem.opd_backend.entity.Doctor;
import com.artem.opd_backend.entity.Patient;
import com.artem.opd_backend.enums.AppointmentStatus;
import com.artem.opd_backend.exception.ResourceNotFoundException;
import com.artem.opd_backend.mapper.AppointmentMapper;
import com.artem.opd_backend.repository.AppointmentRepository;
import com.artem.opd_backend.repository.DoctorRepository;
import com.artem.opd_backend.repository.PatientRepository;
import com.artem.opd_backend.service.AppointmentService;
import com.artem.opd_backend.service.DoctorService;
import com.artem.opd_backend.service.PatientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

@Slf4j
@Service
@RequiredArgsConstructor
public class AppointmentServiceImpl implements AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientService patientService;
    private final DoctorService doctorService;
    private final AppointmentMapper appointmentMapper;

    @Override
    @Transactional
    public AppointmentResponseDTO bookAppointment(AppointmentRequestDTO request) {
        log.info("Processing booking: patientId={}, doctorId={}, time={}",
                request.patientId(), request.doctorId(), request.appointmentTime());

        var patient = patientService.getPatientEntity(request.patientId());
        var doctor = doctorService.getDoctorEntity(request.doctorId());

        var appointment = appointmentMapper.toEntity(request, patient, doctor);

        var saved =  appointmentRepository.save(appointment);
        log.info("Appointment booked successfully with id={}", saved.getId());

        return appointmentMapper.toDto(saved);
    }

    @Override
    public Page<AppointmentResponseDTO> getTodaysAppointments(Pageable pageable) {
        var startOfDay = LocalDate.now().atStartOfDay();
        var endOfDay = LocalDate.now().atTime(LocalTime.MAX);

        var appointmentsPage = appointmentRepository
                .findByAppointmentTimeBetween(startOfDay, endOfDay, pageable);

        log.info("Fetched {} appointments for today (page={}, total={})",
                appointmentsPage.getNumberOfElements(),
                pageable.getPageNumber(),
                appointmentsPage.getTotalElements());

        return appointmentsPage.map(appointmentMapper::toDto);
    }

    @Override
    public Appointment getAppointmentEntity(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Appointment", "id", id));
    }

    @Override
    public void saveEntity(Appointment appointment) {
        appointmentRepository.save(appointment);
    }
}