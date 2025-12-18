package com.example.hrmanagement.controller;

import com.example.hrmanagement.entity.LeaveRequest;
import com.example.hrmanagement.service.LeaveRequestService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for LeaveRequest operations.
 */
@RestController
@RequestMapping("/api/leave-requests")
@CrossOrigin(origins = "*")
public class LeaveRequestController {
    private final LeaveRequestService leaveRequestService;

    public LeaveRequestController(LeaveRequestService leaveRequestService) {
        this.leaveRequestService = leaveRequestService;
    }

    @GetMapping
    public List<LeaveRequest> getAll() {
        return leaveRequestService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<LeaveRequest> getById(@PathVariable Long id) {
        Optional<LeaveRequest> leave = leaveRequestService.findById(id);
        return leave.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<LeaveRequest> create(@RequestBody LeaveRequest leaveRequest) {
        LeaveRequest saved = leaveRequestService.save(leaveRequest);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<LeaveRequest> update(@PathVariable Long id, @RequestBody LeaveRequest leaveRequest) {
        LeaveRequest updated = leaveRequestService.update(id, leaveRequest);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        leaveRequestService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/employee/{employeeId}")
    public List<LeaveRequest> getByEmployee(@PathVariable Long employeeId) {
        return leaveRequestService.findByEmployeeId(employeeId);
    }

    @PostMapping("/employee/{employeeId}")
    public ResponseEntity<LeaveRequest> createEmployeeRequest(@PathVariable Long employeeId, @RequestBody LeaveRequest request) {
        LeaveRequest created = leaveRequestService.createEmployeeRequest(employeeId, request);
        if (created != null) {
            return ResponseEntity.ok(created);
        }
        return ResponseEntity.badRequest().build();
    }

    @PutMapping("/{requestId}/status")
    public ResponseEntity<LeaveRequest> updateStatus(@PathVariable Long requestId, @RequestParam String status, @RequestParam(required = false) Long adminId) {
        LeaveRequest updated = leaveRequestService.updateStatus(requestId, status, adminId);
        if (updated != null) {
            return ResponseEntity.ok(updated);
        }
        return ResponseEntity.notFound().build();
    }
}