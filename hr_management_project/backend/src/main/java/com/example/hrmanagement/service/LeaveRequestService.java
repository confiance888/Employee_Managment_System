package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Admin;
import com.example.hrmanagement.entity.Employee;
import com.example.hrmanagement.entity.LeaveRequest;
import com.example.hrmanagement.repository.AdminRepository;
import com.example.hrmanagement.repository.EmployeeRepository;
import com.example.hrmanagement.repository.LeaveRequestRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service for LeaveRequest entities. Handles persistence and relationship
 * resolution with employees and admins.
 */
@Service
public class LeaveRequestService {
    private final LeaveRequestRepository leaveRequestRepository;
    private final EmployeeRepository employeeRepository;
    private final AdminRepository adminRepository;

    @Autowired
    public LeaveRequestService(LeaveRequestRepository leaveRequestRepository,
                               EmployeeRepository employeeRepository,
                               AdminRepository adminRepository) {
        this.leaveRequestRepository = leaveRequestRepository;
        this.employeeRepository = employeeRepository;
        this.adminRepository = adminRepository;
    }

    public List<LeaveRequest> findAll() {
        return leaveRequestRepository.findAll();
    }

    public Optional<LeaveRequest> findById(Long id) {
        return leaveRequestRepository.findById(id);
    }

    public LeaveRequest save(LeaveRequest request) {
        if (request.getEmployee() != null && request.getEmployee().getId() != null) {
            Employee employee = employeeRepository.findById(request.getEmployee().getId()).orElse(null);
            request.setEmployee(employee);
        }
        if (request.getAdmin() != null && request.getAdmin().getId() != null) {
            Admin admin = adminRepository.findById(request.getAdmin().getId()).orElse(null);
            request.setAdmin(admin);
        }
        return leaveRequestRepository.save(request);
    }

    public LeaveRequest update(Long id, LeaveRequest updated) {
        return leaveRequestRepository.findById(id)
                .map(existing -> {
                    existing.setStartDate(updated.getStartDate());
                    existing.setEndDate(updated.getEndDate());
                    existing.setLeaveType(updated.getLeaveType());
                    existing.setStatus(updated.getStatus());
                    existing.setReason(updated.getReason());
                    if (updated.getEmployee() != null && updated.getEmployee().getId() != null) {
                        Employee employee = employeeRepository.findById(updated.getEmployee().getId()).orElse(null);
                        existing.setEmployee(employee);
                    }
                    if (updated.getAdmin() != null && updated.getAdmin().getId() != null) {
                        Admin admin = adminRepository.findById(updated.getAdmin().getId()).orElse(null);
                        existing.setAdmin(admin);
                    }
                    return leaveRequestRepository.save(existing);
                })
                .orElseGet(() -> {
                    updated.setId(id);
                    return save(updated);
                });
    }

    public void delete(Long id) {
        leaveRequestRepository.deleteById(id);
    }

    public List<LeaveRequest> findByEmployeeId(Long employeeId) {
        return leaveRequestRepository.findByEmployeeIdOrderByStartDateDesc(employeeId);
    }

    public LeaveRequest createEmployeeRequest(Long employeeId, LeaveRequest request) {
        Employee employee = employeeRepository.findById(employeeId).orElse(null);
        if (employee == null) return null;
        
        request.setEmployee(employee);
        request.setStatus("PENDING");
        request.setAdmin(null); // Will be assigned when approved/rejected
        
        // Set current date if not provided
        if (request.getStartDate() == null || request.getEndDate() == null) {
            return null;
        }
        
        return leaveRequestRepository.save(request);
    }

    public LeaveRequest updateStatus(Long requestId, String status, Long adminId) {
        return leaveRequestRepository.findById(requestId)
                .map(existing -> {
                    existing.setStatus(status);
                    if (adminId != null) {
                        Admin admin = adminRepository.findById(adminId).orElse(null);
                        existing.setAdmin(admin);
                    }
                    return leaveRequestRepository.save(existing);
                })
                .orElse(null);
    }
}