package com.artem.opd_backend.dto;

import com.artem.opd_backend.enums.AppointmentStatus;

import java.time.LocalDateTime;

public record AppointmentResponseDTO(
    Long id,
    PatientDTO patient,
    DoctorDTO doctor,
    LocalDateTime appointmentTime,
    AppointmentStatus status
) {}