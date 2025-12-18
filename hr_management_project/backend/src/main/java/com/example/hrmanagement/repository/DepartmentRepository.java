package com.example.hrmanagement.repository;

import com.example.hrmanagement.entity.Department;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * Repository for Department entities.
 */
@Repository
public interface DepartmentRepository extends JpaRepository<Department, Long> {
}