package com.example.hrmanagement.controller;

import com.example.hrmanagement.entity.Payroll;
import com.example.hrmanagement.service.PayrollService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

/**
 * REST controller for Payroll operations.
 */
@RestController
@RequestMapping("/api/payrolls")
@CrossOrigin(origins = "*")
public class PayrollController {
    private final PayrollService payrollService;

    public PayrollController(PayrollService payrollService) {
        this.payrollService = payrollService;
    }

    @GetMapping
    public List<Payroll> getAll() {
        return payrollService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Payroll> getById(@PathVariable Long id) {
        Optional<Payroll> payroll = payrollService.findById(id);
        return payroll.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Payroll> create(@RequestBody Payroll payroll) {
        Payroll saved = payrollService.save(payroll);
        return ResponseEntity.ok(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Payroll> update(@PathVariable Long id, @RequestBody Payroll payroll) {
        Payroll updated = payrollService.update(id, payroll);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        payrollService.delete(id);
        return ResponseEntity.noContent().build();
    }

    @PutMapping("/{id}/status")
    public ResponseEntity<Payroll> updateStatus(@PathVariable Long id, @RequestBody String status) {
        Payroll updated = payrollService.updateStatus(id, status.replace("\"", ""));
        return ResponseEntity.ok(updated);
    }

    @GetMapping("/employees-status")
    public ResponseEntity<List<Object>> getEmployeesWithPayrollStatus() {
        List<Object> employeesWithStatus = payrollService.getEmployeesWithPayrollStatus();
        return ResponseEntity.ok(employeesWithStatus);
    }

    @PutMapping("/employee/{employeeId}/status")
    public ResponseEntity<Payroll> updateStatusByEmployeeId(@PathVariable Long employeeId, @RequestBody String status) {
        Payroll updated = payrollService.updateStatusByEmployeeId(employeeId, status.replace("\"", ""));
        return ResponseEntity.ok(updated);
    }
}