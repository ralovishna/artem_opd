package com.artem.opd_backend.mapper;

import com.artem.opd_backend.dto.PatientDTO;
import com.artem.opd_backend.entity.Patient;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface PatientMapper {
    PatientDTO toDto(Patient patient);
    Patient toEntity(PatientDTO patientDTO);
}