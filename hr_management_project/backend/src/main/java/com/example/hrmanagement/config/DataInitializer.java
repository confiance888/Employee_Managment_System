package com.example.hrmanagement.config;

import com.example.hrmanagement.entity.*;
import com.example.hrmanagement.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;

/**
 * DataInitializer populates the in‑memory database with sample records at
 * application startup. This makes it easy to explore the API without having
 * to manually create data via the REST endpoints.
 */
@Component
public class DataInitializer implements CommandLineRunner {
    private final AdminRepository adminRepository;
    private final DepartmentRepository departmentRepository;
    private final EmployeeRepository employeeRepository;
    private final AttendanceRepository attendanceRepository;
    private final PayrollRepository payrollRepository;
    private final LeaveRequestRepository leaveRequestRepository;

    public DataInitializer(AdminRepository adminRepository,
                           DepartmentRepository departmentRepository,
                           EmployeeRepository employeeRepository,
                           AttendanceRepository attendanceRepository,
                           PayrollRepository payrollRepository,
                           LeaveRequestRepository leaveRequestRepository) {
        this.adminRepository = adminRepository;
        this.departmentRepository = departmentRepository;
        this.employeeRepository = employeeRepository;
        this.attendanceRepository = attendanceRepository;
        this.payrollRepository = payrollRepository;
        this.leaveRequestRepository = leaveRequestRepository;
    }

    @Override
    public void run(String... args) {
        // Only insert sample data if the database is empty
        if (adminRepository.count() > 0) {
            return;
        }

        Admin admin = new Admin();
        admin.setUsername("admin1");
        admin.setPassword("password");
        admin.setEmail("admin1@example.com");
        admin.setRole("SUPER_ADMIN");
        admin.setLastLogin(LocalDateTime.now());
        adminRepository.save(admin);

        Department dept = new Department();
        dept.setDepartmentName("Engineering");
        dept.setLocation("Headquarters");
        dept.setAdmin(admin);
        departmentRepository.save(dept);

        Employee manager = new Employee();
        manager.setFirstName("Alice");
        manager.setLastName("Smith");
        manager.setEmail("alice@example.com");
        manager.setPhone("+123456789");
        manager.setHireDate(LocalDate.of(2020, 1, 15));
        manager.setAddress("123 Main St");
        manager.setDepartment(dept);
        employeeRepository.save(manager);

        Employee employee = new Employee();
        employee.setFirstName("Bob");
        employee.setLastName("Johnson");
        employee.setEmail("bob@example.com");
        employee.setPhone("+987654321");
        employee.setHireDate(LocalDate.of(2021, 6, 1));
        employee.setAddress("456 Secondary Ave");
        employee.setDepartment(dept);
        employee.setManager(manager);
        employeeRepository.save(employee);

        Attendance att = new Attendance();
        att.setEmployee(employee);
        att.setDate(LocalDate.now());
        att.setCheckIn(LocalTime.of(9, 0));
        att.setCheckOut(LocalTime.of(17, 0));
        att.setStatus("Present");
        attendanceRepository.save(att);

        Payroll payroll = new Payroll();
        payroll.setEmployee(employee);
        payroll.setPayDate(LocalDate.now());
        payroll.setAmount(new BigDecimal("1500.00"));
        payroll.setPaymentMethod("BANK_TRANSFER");
        payroll.setStatus("PAID");
        payrollRepository.save(payroll);

        LeaveRequest leave = new LeaveRequest();
        leave.setEmployee(employee);
        leave.setAdmin(admin);
        leave.setStartDate(LocalDate.now().plusDays(10));
        leave.setEndDate(LocalDate.now().plusDays(15));
        leave.setLeaveType("ANNUAL");
        leave.setStatus("PENDING");
        leave.setReason("Family vacation");
        leaveRequestRepository.save(leave);
    }
}