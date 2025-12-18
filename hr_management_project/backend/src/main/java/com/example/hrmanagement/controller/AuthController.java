package com.example.hrmanagement.controller;

import com.example.hrmanagement.entity.Admin;
import com.example.hrmanagement.entity.Employee;
import com.example.hrmanagement.service.AdminService;
import com.example.hrmanagement.service.EmployeeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {
    
    private final AdminService adminService;
    private final EmployeeService employeeService;
    
    public AuthController(AdminService adminService, EmployeeService employeeService) {
        this.adminService = adminService;
        this.employeeService = employeeService;
    }
    
    @PostMapping("/admin/login")
    public ResponseEntity<Map<String, Object>> adminLogin(@RequestBody Map<String, String> credentials) {
        String username = credentials.get("username");
        String password = credentials.get("password");
        
        Admin admin = adminService.findByUsername(username);
        if (admin != null && admin.getPassword().equals(password)) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("user", admin);
            response.put("role", "admin");
            return ResponseEntity.ok(response);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Invalid credentials");
        return ResponseEntity.badRequest().body(response);
    }
    
    @PostMapping("/admin/signup")
    public ResponseEntity<Map<String, Object>> adminSignup(@RequestBody Admin admin) {
        try {
            Admin savedAdmin = adminService.save(admin);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("user", savedAdmin);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Registration failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
    
    @PostMapping("/employee/login")
    public ResponseEntity<Map<String, Object>> employeeLogin(@RequestBody Map<String, String> credentials) {
        String email = credentials.get("email");
        String password = credentials.get("password");
        
        Employee employee = employeeService.findByEmail(email);
        if (employee != null && employee.getPassword() != null && employee.getPassword().equals(password)) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("user", employee);
            response.put("role", "employee");
            return ResponseEntity.ok(response);
        }
        
        Map<String, Object> response = new HashMap<>();
        response.put("success", false);
        response.put("message", "Invalid credentials");
        return ResponseEntity.badRequest().body(response);
    }
    
    @PostMapping("/employee/signup")
    public ResponseEntity<Map<String, Object>> employeeSignup(@RequestBody Employee employee) {
        try {
            Employee savedEmployee = employeeService.save(employee);
            Map<String, Object> response = new HashMap<>();
            response.put("success", true);
            response.put("user", savedEmployee);
            return ResponseEntity.ok(response);
        } catch (Exception e) {
            Map<String, Object> response = new HashMap<>();
            response.put("success", false);
            response.put("message", "Registration failed: " + e.getMessage());
            return ResponseEntity.badRequest().body(response);
        }
    }
}