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


HTTP Method	Endpoint	Description

POST	/login	Admin Login

GET	/	Dashboard

POST	/api/v1/employees	Add Employee

GET	/api/v1/employees	View All Employees

GET	/api/v1/employees/{id}	View Employee by ID

PUT	/api/v1/employees/{id}	Update Employee

DELETE	/api/v1/employees/{id}	Delete Employee

GET	/api/v1/employees/search?name={name}	Search Employee by Name

GET	/api/v1/employees/prefix?prefix={prefix}	Search by Name Prefix

GET	/api/v1/employees/experience?years={years}	Search by Experience

GET	/api/v1/employees/salary?min={min}&max={max}	Search by Salary Range

POST	/logout	Admin Logout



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

LIVE DEMO LINK :https://employeemanagement-production-eb886282.up.railway.app/dashboard.html

<img width="862" height="830" alt="Admin(LOGIN)" src="https://github.com/user-attachments/assets/03468d3d-c60e-410c-82d3-135832c18bc6" />
<img width="1902" height="895" alt="EMS DASHBOARD" src="https://github.com/user-attachments/assets/6cb1e2c3-b6ba-4b9f-8c2a-72421179eb4f" />
<img width="1877" height="747" alt="Adding EMS" src="https://github.com/user-attachments/assets/84c0459f-a193-44c7-a324-199ad7868a97" />
<img width="1880" height="862" alt="View in EMS" src="https://github.com/user-attachments/assets/dc3fc331-3fcb-4bf7-a462-198088f76614" />
<img width="847" height="890" alt="Update " src="https://github.com/user-attachments/assets/3c544ded-4695-4318-ad1f-99d84b3df769" />
<img width="1877" height="511" alt="UPDATE NAEMPLOYEE" src="https://github.com/user-attachments/assets/b3c95c2a-4e25-4461-ae99-65fd9c3a12f4" />
<img width="746" height="846" alt="DELETE(1)" src="https://github.com/user-attachments/assets/11c54aa7-5528-45e3-bcef-3cbb23fa2cbd" />
<img width="746" height="846" alt="DELETE(1)" src="https://github.com/user-attachments/assets/67242e23-f2ce-4910-b720-fa56a8733866" />
<img width="1392" height="697" alt="REPORTS" src="https://github.com/user-attachments/assets/d84b3226-fa44-46c2-bea2-4e560a837094" />
<img width="1132" height="737" alt="SEARCH(P)" src="https://github.com/user-attachments/assets/42db7ba2-8860-4aeb-93b3-a6d5757d04b2" />
<img width="1061" height="800" alt="SEARCH(E)" src="https://github.com/user-attachments/assets/43960325-a3f0-4b33-9970-5b912d4896da" />
<img width="1142" height="800" alt="SEARCH(S)" src="https://github.com/user-attachments/assets/e37e9989-eaa7-406b-9d4b-21b067323f86" />




