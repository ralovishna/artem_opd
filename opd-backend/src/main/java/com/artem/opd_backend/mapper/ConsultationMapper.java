package com.artem.opd_backend.mapper;

import com.artem.opd_backend.dto.ConsultationRequestDTO;
import com.artem.opd_backend.dto.ConsultationResponseDTO;
import com.artem.opd_backend.entity.Appointment;
import com.artem.opd_backend.entity.Consultation;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;

@Mapper(componentModel = MappingConstants.ComponentModel.SPRING, uses = {AppointmentMapper.class})
public interface ConsultationMapper {
    ConsultationResponseDTO toDto(Consultation consultation);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "appointment", source = "appointment")
    @Mapping(target = "bloodPressure", source = "request.bloodPressure")
    @Mapping(target = "temperature", source = "request.temperature")
    @Mapping(target = "notes", source = "request.notes")
    Consultation toEntity(ConsultationRequestDTO request, Appointment appointment);
}