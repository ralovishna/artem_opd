package com.artem.opd_backend.dto;

public record PatientDTO(
    Long id,
    String name,
    String gender,
    Integer age,
    String phoneNumber
) {}