package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Department;
import com.example.hrmanagement.entity.Employee;
import com.example.hrmanagement.repository.DepartmentRepository;
import com.example.hrmanagement.repository.EmployeeRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service for Employee entities. Provides CRUD operations and ensures that
 * relationships to departments and managers are correctly resolved.
 */
@Service
public class EmployeeService {
    private final EmployeeRepository employeeRepository;
    private final DepartmentRepository departmentRepository;

    @Autowired
    public EmployeeService(EmployeeRepository employeeRepository, DepartmentRepository departmentRepository) {
        this.employeeRepository = employeeRepository;
        this.departmentRepository = departmentRepository;
    }

    public List<Employee> findAll() {
        return employeeRepository.findAll();
    }

    public Optional<Employee> findById(Long id) {
        return employeeRepository.findById(id);
    }

    public Employee save(Employee employee) {
        // Attach department if provided
        if (employee.getDepartment() != null && employee.getDepartment().getId() != null) {
            Department dept = departmentRepository.findById(employee.getDepartment().getId())
                    .orElse(null);
            employee.setDepartment(dept);
        }
        // Attach manager if provided
        if (employee.getManager() != null && employee.getManager().getId() != null) {
            Employee manager = employeeRepository.findById(employee.getManager().getId())
                    .orElse(null);
            employee.setManager(manager);
        }
        return employeeRepository.save(employee);
    }

    public Employee update(Long id, Employee updated) {
        return employeeRepository.findById(id)
                .map(existing -> {
                    existing.setFirstName(updated.getFirstName());
                    existing.setLastName(updated.getLastName());
                    existing.setEmail(updated.getEmail());
                    existing.setPhone(updated.getPhone());
                    existing.setHireDate(updated.getHireDate());
                    existing.setAddress(updated.getAddress());
                    if (updated.getDepartment() != null && updated.getDepartment().getId() != null) {
                        Department dept = departmentRepository.findById(updated.getDepartment().getId()).orElse(null);
                        existing.setDepartment(dept);
                    } else {
                        existing.setDepartment(null);
                    }
                    if (updated.getManager() != null && updated.getManager().getId() != null) {
                        Employee manager = employeeRepository.findById(updated.getManager().getId()).orElse(null);
                        existing.setManager(manager);
                    } else {
                        existing.setManager(null);
                    }
                    return employeeRepository.save(existing);
                })
                .orElseGet(() -> {
                    updated.setId(id);
                    return save(updated);
                });
    }

    public void delete(Long id) {
        employeeRepository.deleteById(id);
    }

    public Employee findByEmail(String email) {
        return employeeRepository.findByEmail(email);
    }
}