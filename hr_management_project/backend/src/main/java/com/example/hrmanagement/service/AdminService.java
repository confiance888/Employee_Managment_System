package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Admin;
import com.example.hrmanagement.repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service layer for Admin entities. Provides CRUD operations and abstracts
 * repository interactions from controller logic.
 */
@Service
public class AdminService {
    private final AdminRepository adminRepository;

    @Autowired
    public AdminService(AdminRepository adminRepository) {
        this.adminRepository = adminRepository;
    }

    public List<Admin> findAll() {
        return adminRepository.findAll();
    }

    public Optional<Admin> findById(Long id) {
        return adminRepository.findById(id);
    }

    public Admin save(Admin admin) {
        return adminRepository.save(admin);
    }

    public Admin update(Long id, Admin updatedAdmin) {
        return adminRepository.findById(id)
                .map(existing -> {
                    existing.setUsername(updatedAdmin.getUsername());
                    existing.setPassword(updatedAdmin.getPassword());
                    existing.setEmail(updatedAdmin.getEmail());
                    existing.setRole(updatedAdmin.getRole());
                    existing.setLastLogin(updatedAdmin.getLastLogin());
                    return adminRepository.save(existing);
                })
                .orElseGet(() -> {
                    updatedAdmin.setId(id);
                    return adminRepository.save(updatedAdmin);
                });
    }

    public void delete(Long id) {
        adminRepository.deleteById(id);
    }

    public Admin findByUsername(String username) {
        return adminRepository.findByUsername(username);
    }
}