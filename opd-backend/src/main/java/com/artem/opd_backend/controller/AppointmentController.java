package com.artem.opd_backend.controller;

import com.artem.opd_backend.dto.AppointmentRequestDTO;
import com.artem.opd_backend.dto.AppointmentResponseDTO;
import com.artem.opd_backend.service.AppointmentService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;

@Slf4j
@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<AppointmentResponseDTO> bookAppointment(
            @RequestBody AppointmentRequestDTO request,
            UriComponentsBuilder uriBuilder
    ) {

        log.info("REST request to book appointment for patientId={}", request.patientId());

        var response =
                appointmentService.bookAppointment(request);

        var location = uriBuilder
                .path("/api/appointments/{id}")
                .buildAndExpand(response.id())
                .toUri();

        return ResponseEntity
                .created(location)
                .body(response);
    }

    @GetMapping("/today")
    public ResponseEntity<Page<AppointmentResponseDTO>> getTodaysAppointments(
            Pageable pageable
    ) {
        log.info("REST request to fetch today's appointments, page={}", pageable.getPageNumber());

        var appointments =
                appointmentService.getTodaysAppointments(pageable);

        return ResponseEntity.ok(appointments);
    }
}