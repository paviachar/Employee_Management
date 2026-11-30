# Employee Management System

A web-based **Employee Management System** developed using Java, Spring Boot, Spring Data JPA, MySQL, HTML, CSS, Bootstrap 5, and JavaScript. The application provides a secure and user-friendly interface for managing employee records and generating employee reports.

## Features

- **Admin Login:** Secure authentication using Spring Security.
- **Add Employee:** Register new employees with details.
- **View Employees:** Display all employee records.
- **Update Employee:** Search and update employee information.
- **Delete Employee:** Remove employee records with confirmation.
- **Employee Validation:** Validate employee names, dates, gender, and salary.
- **Employee Reports:**
  - Search employees by name prefix.
  - Find employees based on years of experience.
  - Generate reports based on salary range.
- **Database Integration:** Store and manage employee information using MySQL.
- **Responsive Design:** User-friendly interface built with Bootstrap 5.

## Technologies Used

### Frontend
- HTML5
- CSS3
- Bootstrap 5
- JavaScript

### Backend
- Java 21
- Spring Boot
- Spring MVC
- Spring Data JPA
- Spring Security
- Hibernate
- REST APIs

### Database
- MySQL 8.0

### Development Tools
- Eclipse IDE
- MySQL Workbench

## Project Structure

```text
EmployeeManagementSystem/
│
├── src/
│   └── main/
│       ├── java/com/example/employeemanagement/
│       │   ├── config/
│       │   ├── controller/
│       │   ├── dto/
│       │   ├── entity/
│       │   ├── exception/
│       │   ├── repository/
│       │   └── service/
│       │
│       └── resources/
│           ├── static/
│           │   ├── css/
│           │   ├── js/
│           │   ├── index.html
│           │   ├── login.html
│           │   ├── dashboard.html
│           │   ├── add-employee.html
│           │   ├── view-employees.html
│           │   ├── update-employee.html
│           │   ├── delete-employee.html
│           │   └── reports.html
│           │
│           └── application.properties/
│
├── pom.xml
└── README.md
```

## Database Configuration

1. Install and start MySQL Server.
2. Create the database:

```sql
CREATE DATABASE employee_management_db;
```

3. Configure your MySQL username and password in `application.properties`.

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/employee_management_db
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=8081
```

**Note:** Replace `YOUR_PASSWORD` with your MySQL password. Do not upload your actual database password to GitHub.

## How to Run the Project

1. Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/Employee-Management-System.git
```

2. Open the project in Eclipse IDE.

3. Configure MySQL database credentials in `application.properties`.

4. Make sure Java 21 and Maven are installed.

5. Run the main Spring Boot application:

```text
EmployeeManagementSystemApplication.java
```

6. Open your browser and visit:

```text
http://localhost:8081/
http://localhost:8081/login.html
```

## Application Modules

| Module | Description |
|---|---|
| Admin Login | Secure administrator authentication |
| Dashboard | Main application dashboard |
| Add Employee | Add new employee records |
| View Employees | Display employee details |
| Update Employee | Modify existing employee records |
| Delete Employee | Delete employee records |
| Employee Reports | Generate employee-related reports |


Admin Login Page 
https://github.com/paviachar/Employee_Management/blob/main/Admin(LOGIN).png



Admin Dashboard
https://github.com/paviachar/Employee_Management/blob/main/EMS%20DASHBOARD.png


Add Employee Page https://github.com/paviachar/Employee_Management/blob/main/Adding%20EMS.png



Delete Employee Page https://github.com/paviachar/Employee_Management/blob/main/DELETE.png

https://github.com/paviachar/Employee_Management/blob/main/DELETE(1).png

Update Employee Page   https://github.com/paviachar/Employee_Management/blob/main/Update%20.png
https://github.com/paviachar/Employee_Management/blob/main/UPDATE%20NAEMPLOYEE.png


Employee Reports Dashboard   
https://github.com/paviachar/Employee_Management/blob/main/REPORTS.png
https://github.com/paviachar/Employee_Management/blob/main/SEARCH(P).png
https://github.com/paviachar/Employee_Management/blob/main/SEARCH(E).png
https://github.com/paviachar/Employee_Management/blob/main/SEARCH(S).png
