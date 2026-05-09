package com.artem.opd_backend.service.impl;

import com.artem.opd_backend.dto.PatientDTO;
import com.artem.opd_backend.entity.Patient;
import com.artem.opd_backend.exception.ResourceNotFoundException;
import com.artem.opd_backend.mapper.PatientMapper;
import com.artem.opd_backend.repository.PatientRepository;
import com.artem.opd_backend.service.PatientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Slf4j
public class PatientServiceImpl implements PatientService {

    private final PatientRepository patientRepository;
    private final PatientMapper patientMapper;

    @Override
    @Transactional
    public PatientDTO createPatient(PatientDTO dto) {
        var patient = patientMapper.toEntity(dto);
        var savedPatient = patientRepository.save(patient);

        log.info("Patient created successfully with id={}, phone={}",
                savedPatient.getId(), savedPatient.getPhoneNumber());

        return patientMapper.toDto(savedPatient);
    }

    @Override
    public Page<PatientDTO> getAllPatients(Pageable pageable) {
        var patientsPage = patientRepository.findAll(pageable);

        log.debug("Fetched {} patients (page={}, totalElements={})",
                patientsPage.getNumberOfElements(),
                pageable.getPageNumber(),
                patientsPage.getTotalElements());

        return patientsPage.map(patientMapper::toDto);
    }

    @Override
    public Page<PatientDTO> searchPatients(String query, Pageable pageable) {
        var patientsPage = patientRepository
                .findByNameContainingIgnoreCaseOrPhoneNumberContaining(
                        query,
                        query,
                        pageable
                );

        log.info("Search returned {} patients for query='{}' (page={})",
                patientsPage.getNumberOfElements(),
                query,
                pageable.getPageNumber());

        return patientsPage.map(patientMapper::toDto);
    }

    @Override
    public Patient getPatientEntity(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Patient", "id", id));
    }
}