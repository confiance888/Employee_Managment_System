package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Attendance;
import com.example.hrmanagement.entity.Employee;
import com.example.hrmanagement.repository.AttendanceRepository;
import com.example.hrmanagement.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service for Attendance entities. Provides CRUD operations and resolves the
 * associated employee.
 */
@Service
public class AttendanceService {
    private final AttendanceRepository attendanceRepository;
    private final EmployeeRepository employeeRepository;

    @Autowired
    public AttendanceService(AttendanceRepository attendanceRepository, EmployeeRepository employeeRepository) {
        this.attendanceRepository = attendanceRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<Attendance> findAll() {
        return attendanceRepository.findAll();
    }

    public Optional<Attendance> findById(Long id) {
        return attendanceRepository.findById(id);
    }

    public Attendance save(Attendance attendance) {
        if (attendance.getEmployee() != null && attendance.getEmployee().getId() != null) {
            Employee employee = employeeRepository.findById(attendance.getEmployee().getId()).orElse(null);
            attendance.setEmployee(employee);
        }
        return attendanceRepository.save(attendance);
    }

    public Attendance update(Long id, Attendance updated) {
        return attendanceRepository.findById(id)
                .map(existing -> {
                    existing.setDate(updated.getDate());
                    existing.setCheckIn(updated.getCheckIn());
                    existing.setCheckOut(updated.getCheckOut());
                    existing.setStatus(updated.getStatus());
                    if (updated.getEmployee() != null && updated.getEmployee().getId() != null) {
                        Employee employee = employeeRepository.findById(updated.getEmployee().getId()).orElse(null);
                        existing.setEmployee(employee);
                    }
                    return attendanceRepository.save(existing);
                })
                .orElseGet(() -> {
                    updated.setId(id);
                    return save(updated);
                });
    }

    public void delete(Long id) {
        attendanceRepository.deleteById(id);
    }

    public List<Attendance> findByEmployeeId(Long employeeId) {
        return attendanceRepository.findByEmployeeId(employeeId);
    }

    public Attendance checkIn(Long employeeId, String checkInTime) {
        Employee employee = employeeRepository.findById(employeeId).orElse(null);
        if (employee == null) return null;
        
        // Check if already checked in today
        List<Attendance> todayAttendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, java.time.LocalDate.now());
        if (!todayAttendance.isEmpty()) {
            return null; // Already checked in today
        }
        
        Attendance attendance = new Attendance();
        attendance.setEmployee(employee);
        attendance.setDate(java.time.LocalDate.now());
        
        if (checkInTime != null && !checkInTime.isEmpty()) {
            try {
                attendance.setCheckIn(java.time.LocalTime.parse(checkInTime));
            } catch (Exception e) {
                attendance.setCheckIn(java.time.LocalTime.now());
            }
        } else {
            attendance.setCheckIn(java.time.LocalTime.now());
        }
        
        attendance.setStatus("Present");
        
        return attendanceRepository.save(attendance);
    }

    public Attendance checkOut(Long employeeId, String checkOutTime) {
        List<Attendance> todayAttendance = attendanceRepository.findByEmployeeIdAndDate(employeeId, java.time.LocalDate.now());
        if (!todayAttendance.isEmpty()) {
            Attendance attendance = todayAttendance.get(0);
            
            if (checkOutTime != null && !checkOutTime.isEmpty()) {
                try {
                    attendance.setCheckOut(java.time.LocalTime.parse(checkOutTime));
                } catch (Exception e) {
                    attendance.setCheckOut(java.time.LocalTime.now());
                }
            } else {
                attendance.setCheckOut(java.time.LocalTime.now());
            }
            
            return attendanceRepository.save(attendance);
        }
        return null;
    }
}