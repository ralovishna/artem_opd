package com.artem.opd_backend.repository;

import com.artem.opd_backend.entity.Patient;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PatientRepository extends JpaRepository<Patient, Long> {

    Page<Patient> findByNameContainingIgnoreCaseOrPhoneNumberContaining(String name, String phone, Pageable pageable);
}