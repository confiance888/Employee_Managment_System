package com.example.hrmanagement.service;

import com.example.hrmanagement.entity.Employee;
import com.example.hrmanagement.entity.Payroll;
import com.example.hrmanagement.repository.EmployeeRepository;
import com.example.hrmanagement.repository.PayrollRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

/**
 * Service for Payroll entities. Handles persistence and association with
 * employees.
 */
@Service
public class PayrollService {
    private final PayrollRepository payrollRepository;
    private final EmployeeRepository employeeRepository;

    @Autowired
    public PayrollService(PayrollRepository payrollRepository, EmployeeRepository employeeRepository) {
        this.payrollRepository = payrollRepository;
        this.employeeRepository = employeeRepository;
    }

    public List<Payroll> findAll() {
        return payrollRepository.findAll();
    }

    public Optional<Payroll> findById(Long id) {
        return payrollRepository.findById(id);
    }

    public Payroll save(Payroll payroll) {
        if (payroll.getEmployee() != null && payroll.getEmployee().getId() != null) {
            Employee employee = employeeRepository.findById(payroll.getEmployee().getId()).orElse(null);
            payroll.setEmployee(employee);
        }
        return payrollRepository.save(payroll);
    }

    public Payroll update(Long id, Payroll updated) {
        return payrollRepository.findById(id)
                .map(existing -> {
                    existing.setPayDate(updated.getPayDate());
                    existing.setAmount(updated.getAmount());
                    existing.setPaymentMethod(updated.getPaymentMethod());
                    existing.setStatus(updated.getStatus());
                    if (updated.getEmployee() != null && updated.getEmployee().getId() != null) {
                        Employee employee = employeeRepository.findById(updated.getEmployee().getId()).orElse(null);
                        existing.setEmployee(employee);
                    }
                    return payrollRepository.save(existing);
                })
                .orElseGet(() -> {
                    updated.setId(id);
                    return save(updated);
                });
    }

    public void delete(Long id) {
        payrollRepository.deleteById(id);
    }

    public Payroll updateStatus(Long id, String status) {
        return payrollRepository.findById(id)
                .map(existing -> {
                    existing.setStatus(status);
                    return payrollRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Payroll not found with id: " + id));
    }

    public List<Object> getEmployeesWithPayrollStatus() {
        List<Employee> employees = employeeRepository.findAll();
        return employees.stream().map(employee -> {
            List<Payroll> payrolls = payrollRepository.findByEmployeeId(employee.getId());
            String status = "UNPAID";
            Long payrollId = null;
            if (!payrolls.isEmpty()) {
                Payroll latestPayroll = payrolls.get(payrolls.size() - 1);
                status = latestPayroll.getStatus() != null ? latestPayroll.getStatus() : "UNPAID";
                payrollId = latestPayroll.getId();
            }
            return new EmployeePayrollStatus(employee.getId(), employee.getFirstName(), 
                employee.getLastName(), employee.getEmail(), status, payrollId);
        }).collect(java.util.stream.Collectors.toList());
    }

    public Payroll updateStatusByEmployeeId(Long employeeId, String status) {
        List<Payroll> payrolls = payrollRepository.findByEmployeeId(employeeId);
        if (payrolls.isEmpty()) {
            Employee employee = employeeRepository.findById(employeeId)
                .orElseThrow(() -> new RuntimeException("Employee not found with id: " + employeeId));
            Payroll newPayroll = new Payroll();
            newPayroll.setEmployee(employee);
            newPayroll.setStatus(status);
            newPayroll.setPayDate(java.time.LocalDate.now());
            newPayroll.setAmount(new java.math.BigDecimal("0.00"));
            newPayroll.setPaymentMethod("Bank Transfer");
            return payrollRepository.save(newPayroll);
        } else {
            Payroll latestPayroll = payrolls.get(payrolls.size() - 1);
            latestPayroll.setStatus(status);
            return payrollRepository.save(latestPayroll);
        }
    }

    public static class EmployeePayrollStatus {
        private Long employeeId;
        private String firstName;
        private String lastName;
        private String email;
        private String status;
        private Long payrollId;

        public EmployeePayrollStatus(Long employeeId, String firstName, String lastName, String email, String status, Long payrollId) {
            this.employeeId = employeeId;
            this.firstName = firstName;
            this.lastName = lastName;
            this.email = email;
            this.status = status;
            this.payrollId = payrollId;
        }

        public Long getEmployeeId() { return employeeId; }
        public void setEmployeeId(Long employeeId) { this.employeeId = employeeId; }
        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }
        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }
        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }
        public String getStatus() { return status; }
        public void setStatus(String status) { this.status = status; }
        public Long getPayrollId() { return payrollId; }
        public void setPayrollId(Long payrollId) { this.payrollId = payrollId; }
    }
}