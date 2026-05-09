package com.artem.opd_backend.mapper;

import com.artem.opd_backend.dto.DoctorDTO;
import com.artem.opd_backend.entity.Doctor;
import org.mapstruct.Mapper;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING)
public interface DoctorMapper {
    DoctorDTO toDto(Doctor doctor);
}