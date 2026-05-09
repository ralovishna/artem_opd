package com.artem.opd_backend.mapper;

import com.artem.opd_backend.dto.AppointmentRequestDTO;
import com.artem.opd_backend.dto.AppointmentResponseDTO;
import com.artem.opd_backend.entity.Appointment;
import com.artem.opd_backend.entity.Doctor;
import com.artem.opd_backend.entity.Patient;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingConstants;

// 'uses' tells MapStruct how to convert the nested Patient and Doctor entities!
@Mapper(componentModel = MappingConstants.ComponentModel.SPRING, uses = {PatientMapper.class, DoctorMapper.class})
public interface AppointmentMapper {
    AppointmentResponseDTO toDto(Appointment appointment);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "patient", source = "patient")
    @Mapping(target = "doctor", source = "doctor")
    @Mapping(target = "appointmentTime", source = "request.appointmentTime")
    @Mapping(target = "status", constant = "SCHEDULED")
    Appointment toEntity(AppointmentRequestDTO request, Patient patient, Doctor doctor);
}