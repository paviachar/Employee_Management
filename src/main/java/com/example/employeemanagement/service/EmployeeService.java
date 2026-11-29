
package com.example.employeemanagement.service;

import java.math.BigDecimal;
import java.util.List;

import com.example.employeemanagement.dto.EmployeeDTO;

public interface EmployeeService {

    EmployeeDTO addEmployee(EmployeeDTO employeeDTO);

    List<EmployeeDTO> getAllEmployees();

    EmployeeDTO getEmployeeById(Integer empNo);

    EmployeeDTO updateEmployee(Integer empNo, EmployeeDTO employeeDTO);

    void deleteEmployee(Integer empNo);

    List<EmployeeDTO> findByPrefix(String letter);

    List<EmployeeDTO> findByExperience(int years);

    List<EmployeeDTO> findByMinimumSalary(BigDecimal salary);
}
