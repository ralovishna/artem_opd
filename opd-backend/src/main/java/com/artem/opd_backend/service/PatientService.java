package com.artem.opd_backend.service;

import com.artem.opd_backend.dto.PatientDTO;
import com.artem.opd_backend.entity.Patient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.transaction.annotation.Transactional;

public interface PatientService {

    @Transactional
    PatientDTO createPatient(PatientDTO dto);

    Page<PatientDTO> getAllPatients(Pageable pageable);

    Page<PatientDTO> searchPatients(String query, Pageable pageable);

    Patient getPatientEntity(Long id);
}
