package com.artem.opd_backend.service;

import com.artem.opd_backend.dto.ConsultationRequestDTO;
import com.artem.opd_backend.dto.ConsultationResponseDTO;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

public interface ConsultationService {
    @Transactional
    ConsultationResponseDTO saveConsultation(ConsultationRequestDTO request);

    Page<ConsultationResponseDTO> getPatientConsultations(Long patientId, Pageable pageable);
}
