package com.artem.opd_backend.dto;

public record DoctorDTO(
    Long id,
    String name,
    String specialization
) {}