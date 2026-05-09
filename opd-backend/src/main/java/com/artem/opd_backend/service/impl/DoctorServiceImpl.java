package com.artem.opd_backend.service.impl;

import com.artem.opd_backend.dto.DoctorDTO;
import com.artem.opd_backend.entity.Doctor;
import com.artem.opd_backend.exception.ResourceNotFoundException;
import com.artem.opd_backend.mapper.DoctorMapper;
import com.artem.opd_backend.repository.DoctorRepository;
import com.artem.opd_backend.service.DoctorService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class DoctorServiceImpl implements DoctorService {

    private final DoctorRepository doctorRepository;
    private final DoctorMapper doctorMapper;

    public Doctor getDoctorEntity(Long id) {
        return doctorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Doctor", "id", id));
    }

    @Override
    public List<DoctorDTO> getAllDoctors() {
        log.info("Fetching all doctors for dropdown");
        return doctorRepository.findAll().stream()
                .map(doctorMapper::toDto)
                .collect(Collectors.toList());
    }
}