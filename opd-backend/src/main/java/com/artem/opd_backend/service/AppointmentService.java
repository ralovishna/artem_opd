package com.artem.opd_backend.service;

import com.artem.opd_backend.dto.AppointmentRequestDTO;
import com.artem.opd_backend.dto.AppointmentResponseDTO;
import com.artem.opd_backend.entity.Appointment;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;

public interface AppointmentService {
    AppointmentResponseDTO bookAppointment(AppointmentRequestDTO request);

    Page<AppointmentResponseDTO> getTodaysAppointments(Pageable pageable);

    Appointment getAppointmentEntity(Long id);

    void saveEntity(Appointment appointment);
}
