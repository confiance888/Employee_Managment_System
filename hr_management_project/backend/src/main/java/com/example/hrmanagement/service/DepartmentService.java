package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Admin;
import com.example.hrmanagement.entity.Department;
import com.example.hrmanagement.repository.AdminRepository;
import com.example.hrmanagement.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service for Department entities. Handles CRUD operations and associates
 * departments with admins when required.
 */
@Service
public class DepartmentService {
    private final DepartmentRepository departmentRepository;
    private final AdminRepository adminRepository;

    @Autowired
    public DepartmentService(DepartmentRepository departmentRepository, AdminRepository adminRepository) {
        this.departmentRepository = departmentRepository;
        this.adminRepository = adminRepository;
    }

    public List<Department> findAll() {
        return departmentRepository.findAll();
    }

    public Optional<Department> findById(Long id) {
        return departmentRepository.findById(id);
    }

    public Department save(Department department) {
        if (department.getAdmin() != null && department.getAdmin().getId() != null) {
            // Attach existing admin to prevent transient entity exception
            Admin admin = adminRepository.findById(department.getAdmin().getId())
                    .orElse(null);
            department.setAdmin(admin);
        }
        return departmentRepository.save(department);
    }

    public Department update(Long id, Department updated) {
        return departmentRepository.findById(id)
                .map(existing -> {
                    existing.setDepartmentName(updated.getDepartmentName());
                    existing.setLocation(updated.getLocation());
                    if (updated.getAdmin() != null && updated.getAdmin().getId() != null) {
                        Admin admin = adminRepository.findById(updated.getAdmin().getId())
                                .orElse(null);
                        existing.setAdmin(admin);
                    } else {
                        existing.setAdmin(null);
                    }
                    return departmentRepository.save(existing);
                })
                .orElseGet(() -> {
                    updated.setId(id);
                    return save(updated);
                });
    }

    public void delete(Long id) {
        departmentRepository.deleteById(id);
    }
}