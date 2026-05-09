package com.artem.opd_backend.dto;

public record ConsultationResponseDTO(
    Long id,
    AppointmentResponseDTO appointment,
    String bloodPressure,
    String temperature,
    String notes
) {}