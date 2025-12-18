const API_BASE = 'http://localhost:8080/api';

// Load employees from backend and populate table
async function loadEmployees() {
    try {
        const response = await fetch(`${API_BASE}/employees`);
        const employees = await response.json();
        renderEmployees(employees);
    } catch (error) {
        console.error('Error loading employees:', error);
    }
}

// Render employees into the table
function renderEmployees(employees) {
    const tbody = document.querySelector('#employeesTable tbody');
    tbody.innerHTML = '';
    employees.forEach(emp => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${emp.id}</td>
            <td>${emp.firstName}</td>
            <td>${emp.lastName}</td>
            <td>${emp.email}</td>
            <td>${emp.phone || ''}</td>
            <td>${emp.hireDate || ''}</td>
            <td>${emp.department ? emp.department.id : ''}</td>
            <td>${emp.manager ? emp.manager.id : ''}</td>
            <td>
                <button data-action="edit" data-id="${emp.id}">Edit</button>
                <button data-action="delete" data-id="${emp.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    // Attach listeners for edit and delete buttons
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editEmployee(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deleteEmployee(btn.getAttribute('data-id')));
    });
}

// Fill form with selected employee data for editing
async function editEmployee(id) {
    try {
        const response = await fetch(`${API_BASE}/employees/${id}`);
        if (!response.ok) return;
        const emp = await response.json();
        document.getElementById('employeeId').value = emp.id;
        document.getElementById('firstName').value = emp.firstName || '';
        document.getElementById('lastName').value = emp.lastName || '';
        document.getElementById('email').value = emp.email || '';
        document.getElementById('phone').value = emp.phone || '';
        document.getElementById('hireDate').value = emp.hireDate || '';
        document.getElementById('address').value = emp.address || '';
        document.getElementById('departmentId').value = emp.department ? emp.department.id : '';
        document.getElementById('managerId').value = emp.manager ? emp.manager.id : '';
    } catch (error) {
        console.error('Error editing employee:', error);
    }
}

// Delete an employee
async function deleteEmployee(id) {
    if (!confirm('Are you sure you want to delete this employee?')) return;
    try {
        await fetch(`${API_BASE}/employees/${id}`, { method: 'DELETE' });
        // Reload list after deletion
        loadEmployees();
    } catch (error) {
        console.error('Error deleting employee:', error);
    }
}

// Submit form to create or update employee
async function submitEmployeeForm(event) {
    event.preventDefault();
    const id = document.getElementById('employeeId').value;
    const employeeData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        hireDate: document.getElementById('hireDate').value || null,
        address: document.getElementById('address').value,
        department: null,
        manager: null
    };
    // Set nested department if provided
    const deptId = document.getElementById('departmentId').value;
    if (deptId) {
        employeeData.department = { id: parseInt(deptId) };
    }
    // Set nested manager if provided
    const mgrId = document.getElementById('managerId').value;
    if (mgrId) {
        employeeData.manager = { id: parseInt(mgrId) };
    }
    try {
        let method = 'POST';
        let url = `${API_BASE}/employees`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/employees/${id}`;
        }
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(employeeData)
        });
        if (response.ok) {
            resetEmployeeForm();
            loadEmployees();
        } else {
            console.error('Failed to save employee', await response.text());
        }
    } catch (error) {
        console.error('Error saving employee:', error);
    }
}

// Reset the employee form
function resetEmployeeForm() {
    document.getElementById('employeeId').value = '';
    document.getElementById('employeeForm').reset();
}

document.getElementById('loadEmployeesBtn').addEventListener('click', loadEmployees);
document.getElementById('employeeForm').addEventListener('submit', submitEmployeeForm);
document.getElementById('resetFormBtn').addEventListener('click', resetEmployeeForm);

// Automatically load employees when page loads
window.addEventListener('load', loadEmployees);