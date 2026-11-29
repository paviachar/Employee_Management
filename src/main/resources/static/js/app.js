
const API = "/api/v1/employees";

const form = document.getElementById("employeeForm");
const tableBody = document.getElementById("employeeTable");
const alertBox = document.getElementById("alertBox");
const dojInput = document.getElementById("doj");

// Get today's date in local YYYY-MM-DD format
function getTodayString() {
    const today = new Date();

    return [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");
}

// Prevent selecting a future joining date
function setJoiningDateMax() {
    dojInput.max = getTodayString();
}

setJoiningDateMax();

// Display success and error messages
function showMessage(message, type = "success") {
    alertBox.innerHTML = `
        <div class="alert alert-${type}" role="alert">
            ${escapeHtml(message)}
        </div>
    `;
}

// Prevent HTML injection
function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Send requests to Spring Boot
async function request(url, options = {}) {

    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {})
        }
    });

    if (response.status === 204) {
        return null;
    }

    const text = await response.text();
    let data = null;

    if (text) {
        try {
            data = JSON.parse(text);
        } catch {
            data = text;
        }
    }

    if (!response.ok) {
        const message = data && typeof data === "object"
            ? Object.values(data).join(", ")
            : (data || "Request failed");

        throw new Error(message);
    }

    return data;
}

// Display employees in the table
function renderEmployees(employees) {

    tableBody.innerHTML = "";

    if (!employees || employees.length === 0) {
        tableBody.innerHTML = `
            <tr>
                <td colspan="6" class="text-center">
                    No employee records found
                </td>
            </tr>
        `;
        return;
    }

    employees.forEach(employee => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${employee.empNo}</td>

            <td>${escapeHtml(employee.empName)}</td>

            <td>${escapeHtml(employee.doj)}</td>

            <td>${escapeHtml(employee.gender)}</td>

            <td>${Number(employee.bsalary).toFixed(2)}</td>

            <td>
                <button class="btn btn-warning btn-sm action-btn"
                    data-action="edit"
                    data-id="${employee.empNo}">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm action-btn"
                    data-action="delete"
                    data-id="${employee.empNo}">
                    Delete
                </button>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Display all employees
async function loadEmployees() {

    try {

        const employees = await request(API);

        renderEmployees(employees);

    } catch (error) {

        showMessage(error.message, "danger");
    }
}

// Reset employee form
function resetForm() {

    form.reset();

    document.getElementById("empNo").value = "";

    document.getElementById("formTitle").textContent =
        "Add Employee";

    document.getElementById("saveBtn").textContent =
        "Save Employee";

    setJoiningDateMax();
}

// Add or Update Employee
form.addEventListener("submit", async function(event) {

    event.preventDefault();

    const empNo = document.getElementById("empNo").value;

    const employee = {

        empName: document.getElementById("empName").value.trim(),

        doj: document.getElementById("doj").value,

        gender: document.getElementById("gender").value,

        bsalary: Number(document.getElementById("bsalary").value)
    };

    // Update maximum joining date
    setJoiningDateMax();

    const todayString = getTodayString();

    // Validate employee details
    if (
        !employee.empName ||
        !employee.doj ||
        !employee.gender ||
        !Number.isFinite(employee.bsalary) ||
        employee.bsalary <= 0
    ) {
        showMessage(
            "Please enter valid details in all fields.",
            "warning"
        );
        return;
    }

    // Prevent future joining dates
    if (employee.doj > todayString) {

        showMessage(
            "Date of Joining cannot be in the future.",
            "warning"
        );
        return;
    }

    try {

        if (empNo) {

            await request(`${API}/${empNo}`, {
                method: "PUT",
                body: JSON.stringify(employee)
            });

            showMessage("Employee updated successfully.");

        } else {

            await request(API, {
                method: "POST",
                body: JSON.stringify(employee)
            });

            showMessage("Employee added successfully.");
        }

        resetForm();

        await loadEmployees();

    } catch (error) {

        showMessage(error.message, "danger");
    }
});

// Edit and Delete Employee
tableBody.addEventListener("click", async function(event) {

    const button = event.target.closest("button[data-action]");

    if (!button) return;

    const id = button.dataset.id;

    try {

        // Edit Employee
        if (button.dataset.action === "edit") {

            const employee = await request(`${API}/${id}`);

            document.getElementById("empNo").value =
                employee.empNo;

            document.getElementById("empName").value =
                employee.empName;

            document.getElementById("doj").value =
                employee.doj;

            setJoiningDateMax();

            document.getElementById("gender").value =
                employee.gender;

            document.getElementById("bsalary").value =
                employee.bsalary;

            document.getElementById("formTitle").textContent =
                "Update Employee";

            document.getElementById("saveBtn").textContent =
                "Update Employee";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        }

        // Delete Employee
        else if (button.dataset.action === "delete") {

            if (!confirm(
                "Are you sure you want to delete this employee?"
            )) {
                return;
            }

            await request(`${API}/${id}`, {
                method: "DELETE"
            });

            showMessage("Employee deleted successfully.");

            await loadEmployees();
        }

    } catch (error) {

        showMessage(error.message, "danger");
    }
});

// Search employee by ID
document.getElementById("searchIdBtn")
    .addEventListener("click", async function() {

        const id = document.getElementById("searchId").value;

        if (!id || Number(id) <= 0) {

            showMessage(
                "Enter a valid employee number.",
                "warning"
            );
            return;
        }

        try {

            const employee = await request(`${API}/${id}`);

            renderEmployees([employee]);

        } catch (error) {

            renderEmployees([]);

            showMessage(error.message, "danger");
        }
    });

// Search employees by name prefix
document.getElementById("prefixBtn")
    .addEventListener("click", async function() {

        const letter =
            document.getElementById("prefix").value.trim();

        if (!letter) {

            showMessage(
                "Enter a starting letter.",
                "warning"
            );
            return;
        }

        try {

            const params = new URLSearchParams({ letter });

            const employees = await request(
                `${API}/reports/prefix?${params}`
            );

            renderEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");
        }
    });

// Search employees by experience
document.getElementById("experienceBtn")
    .addEventListener("click", async function() {

        const years = document.getElementById("years").value;

        if (
            years === "" ||
            !Number.isInteger(Number(years)) ||
            Number(years) < 0
        ) {

            showMessage(
                "Enter valid years of experience.",
                "warning"
            );
            return;
        }

        try {

            const params = new URLSearchParams({ years });

            const employees = await request(
                `${API}/reports/experience?${params}`
            );

            renderEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");
        }
    });

// Search employees by minimum salary
document.getElementById("salaryBtn")
    .addEventListener("click", async function() {

        const minSalary =
            document.getElementById("minSalary").value;

        if (
            minSalary === "" ||
            !Number.isFinite(Number(minSalary)) ||
            Number(minSalary) <= 0
        ) {

            showMessage(
                "Enter a minimum salary greater than zero.",
                "warning"
            );
            return;
        }

        try {

            const params = new URLSearchParams({ minSalary });

            const employees = await request(
                `${API}/reports/salary?${params}`
            );

            renderEmployees(employees);

        } catch (error) {

            showMessage(error.message, "danger");
        }
    });

// Refresh employee records
document.getElementById("refreshBtn")
    .addEventListener("click", loadEmployees);

// Display all employees
document.getElementById("showAllBtn")
    .addEventListener("click", loadEmployees);

// Reset employee form
document.getElementById("resetBtn")
    .addEventListener("click", resetForm);

// Load employees when the page opens
loadEmployees();
