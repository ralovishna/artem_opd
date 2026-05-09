package com.artem.opd_backend.controller;

import com.artem.opd_backend.dto.ConsultationRequestDTO;
import com.artem.opd_backend.dto.ConsultationResponseDTO;
import com.artem.opd_backend.service.ConsultationService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
@Slf4j
public class ConsultationController {

    private final ConsultationService consultationService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ConsultationResponseDTO saveConsultation(@RequestBody ConsultationRequestDTO request) {
        log.info("REST request to save consultation for appointmentId={}", request.appointmentId());
        return consultationService.saveConsultation(request);
    }

    @GetMapping("/patient/{patientId}")
    public Page<ConsultationResponseDTO> getPatientConsultations(
            @PathVariable Long patientId,
            Pageable pageable) {
        log.info("REST request to fetch consultations for patientId={}, page={}",
                patientId, pageable.getPageNumber());
        return consultationService.getPatientConsultations(patientId, pageable);
    }
}