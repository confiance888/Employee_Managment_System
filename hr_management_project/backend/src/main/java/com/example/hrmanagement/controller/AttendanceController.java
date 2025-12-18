package com.example.hrmanagement.controller;

import com.example.hrmanagement.entity.Attendance;
import com.example.hrmanagement.service.AttendanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for Attendance operations.
 */
@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {
    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping
    public List<Attendance> getAll() {
        return attendanceService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Attendance> getById(@PathVariable Long id) {
        Optional<Attendance> attendance = attendanceService.findById(id);
        return attendance.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Attendance> create(@RequestBody Attendance attendance) {
        Attendance saved = attendanceService.save(attendance);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Attendance> update(@PathVariable Long id, @RequestBody Attendance attendance) {
        Attendance updated = attendanceService.update(id, attendance);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        attendanceService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/employee/{employeeId}")
    public List<Attendance> getByEmployee(@PathVariable Long employeeId) {
        return attendanceService.findByEmployeeId(employeeId);
    }

    @PostMapping("/checkin/{employeeId}")
    public ResponseEntity<Attendance> checkIn(@PathVariable Long employeeId, @RequestBody(required = false) java.util.Map<String, String> timeData) {
        String checkInTime = timeData != null ? timeData.get("checkInTime") : null;
        Attendance attendance = attendanceService.checkIn(employeeId, checkInTime);
        if (attendance != null) {
            return ResponseEntity.ok(attendance);
        }
        return ResponseEntity.badRequest().build();
    }

    @PutMapping("/checkout/{employeeId}")
    public ResponseEntity<Attendance> checkOut(@PathVariable Long employeeId, @RequestBody(required = false) java.util.Map<String, String> timeData) {
        String checkOutTime = timeData != null ? timeData.get("checkOutTime") : null;
        Attendance attendance = attendanceService.checkOut(employeeId, checkOutTime);
        if (attendance != null) {
            return ResponseEntity.ok(attendance);
        }
        return ResponseEntity.badRequest().build();
    }
}