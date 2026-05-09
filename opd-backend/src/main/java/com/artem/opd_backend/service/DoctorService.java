package com.artem.opd_backend.service;

import com.artem.opd_backend.dto.DoctorDTO;
import com.artem.opd_backend.entity.Doctor;

import java.util.List;

public interface DoctorService {

    Doctor getDoctorEntity(Long id);

    List<DoctorDTO> getAllDoctors();
}
