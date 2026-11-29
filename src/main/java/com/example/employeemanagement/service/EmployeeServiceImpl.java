
package com.example.employeemanagement.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.example.employeemanagement.dto.EmployeeDTO;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.repository.EmployeeRepository;

@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {

    private final EmployeeRepository repository;

    public EmployeeServiceImpl(EmployeeRepository repository) {
        this.repository = repository;
    }

    // Convert Entity into DTO
    private EmployeeDTO convertToDTO(Employee employee) {

        EmployeeDTO dto = new EmployeeDTO();

        dto.setEmpNo(employee.getEmpNo());
        dto.setEmpName(employee.getEmpName());
        dto.setDoj(employee.getDoj());
        dto.setGender(employee.getGender());
        dto.setBsalary(employee.getBsalary());

        return dto;
    }

    // Convert DTO into Entity
    private Employee convertToEntity(EmployeeDTO dto) {

        Employee employee = new Employee();

        employee.setEmpName(dto.getEmpName().trim());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());

        return employee;
    }

    // Add Employee
    @Override
    public EmployeeDTO addEmployee(EmployeeDTO dto) {

        Employee employee = convertToEntity(dto);

        Employee savedEmployee = repository.save(employee);

        return convertToDTO(savedEmployee);
    }

    // Display All Employees
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> getAllEmployees() {

        return repository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Get Employee By ID
    @Override
    @Transactional(readOnly = true)
    public EmployeeDTO getEmployeeById(Integer empNo) {

        Employee employee = repository.findById(empNo)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        return convertToDTO(employee);
    }

    // Update Employee
    @Override
    public EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO dto) {

        Employee employee = repository.findById(empNo)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        employee.setEmpName(dto.getEmpName().trim());
        employee.setDoj(dto.getDoj());
        employee.setGender(dto.getGender());
        employee.setBsalary(dto.getBsalary());

        Employee updatedEmployee = repository.save(employee);

        return convertToDTO(updatedEmployee);
    }

    // Delete Employee
    @Override
    public void deleteEmployee(Integer empNo) {

        Employee employee = repository.findById(empNo)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Employee not found"));

        repository.delete(employee);
    }

    // Search By Name Prefix
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> findByPrefix(String letter) {

        return repository.findByEmpNameStartingWithIgnoreCase(letter)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Search By Experience
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> findByExperience(int years) {

        if (years < 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "Years cannot be negative");
        }

        LocalDate cutoffDate = LocalDate.now().minusYears(years);

        return repository.findByDojBefore(cutoffDate)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    // Search By Minimum Salary
    @Override
    @Transactional(readOnly = true)
    public List<EmployeeDTO> findByMinimumSalary(BigDecimal salary) {

        if (salary == null || salary.compareTo(BigDecimal.ZERO) <= 0) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Minimum salary must be greater than zero");
        }

        return repository.findByBsalaryGreaterThanEqual(salary)
                .stream()
                .map(this::convertToDTO)
                .toList();
    }
}
