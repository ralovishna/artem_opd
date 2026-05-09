package com.artem.opd_backend.dto;

public record ConsultationRequestDTO(
    Long appointmentId,
    String bloodPressure,
    String temperature,
    String notes
) {}