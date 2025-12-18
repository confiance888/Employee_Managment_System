const API_BASE = 'http://localhost:8080/api';

async function loadDepartments() {
    try {
        const response = await fetch(`${API_BASE}/departments`);
        const departments = await response.json();
        renderDepartments(departments);
    } catch (error) {
        console.error('Error loading departments:', error);
    }
}

function renderDepartments(departments) {
    const tbody = document.querySelector('#departmentsTable tbody');
    tbody.innerHTML = '';
    departments.forEach(dept => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${dept.id}</td>
            <td>${dept.departmentName}</td>
            <td>${dept.location || ''}</td>
            <td>${dept.admin ? dept.admin.id : ''}</td>
            <td>
                <button data-action="edit" data-id="${dept.id}">Edit</button>
                <button data-action="delete" data-id="${dept.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    // Attach handlers
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editDepartment(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deleteDepartment(btn.getAttribute('data-id')));
    });
}

async function editDepartment(id) {
    try {
        const response = await fetch(`${API_BASE}/departments/${id}`);
        if (!response.ok) return;
        const dept = await response.json();
        document.getElementById('departmentId').value = dept.id;
        document.getElementById('departmentName').value = dept.departmentName || '';
        document.getElementById('departmentLocation').value = dept.location || '';
        document.getElementById('departmentAdminId').value = dept.admin ? dept.admin.id : '';
    } catch (error) {
        console.error('Error editing department:', error);
    }
}

async function deleteDepartment(id) {
    if (!confirm('Delete this department?')) return;
    try {
        await fetch(`${API_BASE}/departments/${id}`, { method: 'DELETE' });
        loadDepartments();
    } catch (error) {
        console.error('Error deleting department:', error);
    }
}

async function submitDepartmentForm(event) {
    event.preventDefault();
    const id = document.getElementById('departmentId').value;
    const deptData = {
        departmentName: document.getElementById('departmentName').value,
        location: document.getElementById('departmentLocation').value,
        admin: null
    };
    const adminId = document.getElementById('departmentAdminId').value;
    if (adminId) {
        deptData.admin = { id: parseInt(adminId) };
    }
    try {
        let method = 'POST';
        let url = `${API_BASE}/departments`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/departments/${id}`;
        }
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(deptData)
        });
        if (response.ok) {
            resetDepartmentForm();
            loadDepartments();
        } else {
            console.error('Failed to save department', await response.text());
        }
    } catch (error) {
        console.error('Error saving department:', error);
    }
}

function resetDepartmentForm() {
    document.getElementById('departmentId').value = '';
    document.getElementById('departmentForm').reset();
}

document.getElementById('loadDepartmentsBtn').addEventListener('click', loadDepartments);
document.getElementById('departmentForm').addEventListener('submit', submitDepartmentForm);
document.getElementById('resetDepartmentFormBtn').addEventListener('click', resetDepartmentForm);

window.addEventListener('load', loadDepartments);