
package com.example.employeemanagement.controller;

import java.math.BigDecimal;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.service.EmployeeService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/v1/employees")
public class EmployeeController {

    private final EmployeeService employeeService;

    public EmployeeController(EmployeeService employeeService) {
        this.employeeService = employeeService;
    }

    // Add Employee
    @PostMapping
    public ResponseEntity<EmployeeDTO> addEmployee(
            @Valid @RequestBody EmployeeDTO employeeDTO) {

        EmployeeDTO savedEmployee =
                employeeService.addEmployee(employeeDTO);

        return new ResponseEntity<>(savedEmployee, HttpStatus.CREATED);
    }

    // Display All Employees
    @GetMapping
    public ResponseEntity<List<EmployeeDTO>> getAllEmployees() {

        return ResponseEntity.ok(
                employeeService.getAllEmployees());
    }

    // Get Employee By ID
    @GetMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> getEmployeeById(
            @PathVariable Integer empNo) {

        return ResponseEntity.ok(
                employeeService.getEmployeeById(empNo));
    }

    // Update Employee
    @PutMapping("/{empNo}")
    public ResponseEntity<EmployeeDTO> updateEmployee(
            @PathVariable Integer empNo,
            @Valid @RequestBody EmployeeDTO employeeDTO) {

        EmployeeDTO updatedEmployee =
                employeeService.updateEmployee(empNo, employeeDTO);

        return ResponseEntity.ok(updatedEmployee);
    }

    // Delete Employee
    @DeleteMapping("/{empNo}")
    public ResponseEntity<Void> deleteEmployee(
            @PathVariable Integer empNo) {

        employeeService.deleteEmployee(empNo);

        return ResponseEntity.noContent().build();
    }

    // Search By Name Prefix
    @GetMapping("/reports/prefix")
    public ResponseEntity<List<EmployeeDTO>> findByPrefix(
            @RequestParam String letter) {

        if (letter == null || letter.isBlank()) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Letter is required");
        }

        return ResponseEntity.ok(
                employeeService.findByPrefix(letter.trim()));
    }

    // Search By Experience
    @GetMapping("/reports/experience")
    public ResponseEntity<List<EmployeeDTO>> findByExperience(
            @RequestParam int years) {

        return ResponseEntity.ok(
                employeeService.findByExperience(years));
    }

    // Search By Minimum Salary
    @GetMapping("/reports/salary")
    public ResponseEntity<List<EmployeeDTO>> findBySalary(
            @RequestParam BigDecimal minSalary) {

        return ResponseEntity.ok(
                employeeService.findByMinimumSalary(minSalary));
    }
}
