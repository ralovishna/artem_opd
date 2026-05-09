package com.artem.opd_backend.service.impl;

import com.artem.opd_backend.dto.ConsultationRequestDTO;
import com.artem.opd_backend.dto.ConsultationResponseDTO;
import com.artem.opd_backend.entity.Consultation;
import com.artem.opd_backend.enums.AppointmentStatus;
import com.artem.opd_backend.mapper.ConsultationMapper;
import com.artem.opd_backend.repository.AppointmentRepository;
import com.artem.opd_backend.repository.ConsultationRepository;
import com.artem.opd_backend.service.AppointmentService;
import com.artem.opd_backend.service.ConsultationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Slf4j
@Service
@RequiredArgsConstructor
public class ConsultationServiceImpl implements ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentService appointmentService;
    private final ConsultationMapper consultationMapper;

    @Override
    @Transactional
    public ConsultationResponseDTO saveConsultation(ConsultationRequestDTO request) {
        log.info("Processing consultation for appointmentId={}", request.appointmentId());

        var appointment = appointmentService.getAppointmentEntity(request.appointmentId());

        if (appointment.getStatus() == AppointmentStatus.COMPLETED) {
            log.warn("Attempted duplicate consultation for appointmentId={}", request.appointmentId());
            throw new IllegalStateException("Consultation already completed for this appointment");
        }

        appointment.setStatus(AppointmentStatus.COMPLETED);
        appointmentService.saveEntity(appointment);

        var consultation = consultationMapper.toEntity(request, appointment);
        var saved = consultationRepository.save(consultation);

        log.info("Consultation saved successfully with id={}, appointmentId={}",
                saved.getId(), appointment.getId());

        return consultationMapper.toDto(saved);
    }

    @Override
    public Page<ConsultationResponseDTO> getPatientConsultations(Long patientId, Pageable pageable) {
        var consultationsPage = consultationRepository.findByAppointmentPatientId(patientId, pageable);

        log.info("Fetched {} consultations for patientId={} (page={})",
                consultationsPage.getNumberOfElements(), patientId, pageable.getPageNumber());

        return consultationsPage.map(consultationMapper::toDto);
    }
}