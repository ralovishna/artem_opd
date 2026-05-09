package com.artem.opd_backend.dto;

import java.time.LocalDateTime;

public record AppointmentRequestDTO(
    Long patientId,
    Long doctorId,
    LocalDateTime appointmentTime
) {}