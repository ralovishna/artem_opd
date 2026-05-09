package com.artem.opd_backend.controller;

import com.artem.opd_backend.dto.PatientDTO;
import com.artem.opd_backend.service.PatientService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*") 
@RequiredArgsConstructor
@Slf4j
public class PatientController {

    private final PatientService patientService;

    @PostMapping
    public ResponseEntity<PatientDTO> createPatient(
            @RequestBody PatientDTO patientDTO,
            UriComponentsBuilder uriBuilder
    ) {
        log.info("REST request to create patient with phone={}", patientDTO.phoneNumber());

        var createdPatient = patientService.createPatient(patientDTO);

        var location = uriBuilder
                .path("/api/patients/{id}")
                .buildAndExpand(createdPatient.id())
                .toUri();

        return ResponseEntity
                .created(location)
                .body(createdPatient);
    }

    @GetMapping
    public ResponseEntity<Page<PatientDTO>> getAllPatients(Pageable pageable) {
        log.info("REST request to fetch all patients, page={}", pageable.getPageNumber());
        return ResponseEntity.ok(patientService.getAllPatients(pageable));
    }

    @GetMapping("/search")
    public ResponseEntity<Page<PatientDTO>> searchPatients(@RequestParam String query, Pageable pageable) {
        log.info("REST request to search patients, query='{}', page={}", query, pageable.getPageNumber());
        return ResponseEntity.ok(patientService.searchPatients(query, pageable));
    }
}