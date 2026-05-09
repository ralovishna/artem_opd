package com.artem.opd_backend.repository;

import com.artem.opd_backend.entity.Consultation;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
    
    // Find all completed consultations for a specific patient
    Page<Consultation> findByAppointmentPatientId(Long patientId, Pageable pageable);
}