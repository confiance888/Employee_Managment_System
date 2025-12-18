const API_BASE = 'http://localhost:8080/api';

async function loadAdmins() {
    try {
        const resp = await fetch(`${API_BASE}/admins`);
        const admins = await resp.json();
        renderAdmins(admins);
    } catch (err) {
        console.error('Error loading admins:', err);
    }
}

function renderAdmins(admins) {
    const tbody = document.querySelector('#adminsTable tbody');
    tbody.innerHTML = '';
    admins.forEach(a => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${a.id}</td>
            <td>${a.username || ''}</td>
            <td>${a.email || ''}</td>
            <td>${a.role || ''}</td>
            <td>${a.lastLogin ? a.lastLogin.replace('T', ' ').substring(0, 19) : ''}</td>
            <td>
                <button data-action="edit" data-id="${a.id}">Edit</button>
                <button data-action="delete" data-id="${a.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editAdmin(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deleteAdmin(btn.getAttribute('data-id')));
    });
}

async function editAdmin(id) {
    try {
        const resp = await fetch(`${API_BASE}/admins/${id}`);
        if (!resp.ok) return;
        const a = await resp.json();
        document.getElementById('adminId').value = a.id;
        document.getElementById('adminUsername').value = a.username || '';
        document.getElementById('adminPassword').value = a.password || '';
        document.getElementById('adminEmail').value = a.email || '';
        document.getElementById('adminRole').value = a.role || '';
    } catch (err) {
        console.error('Error editing admin:', err);
    }
}

async function deleteAdmin(id) {
    if (!confirm('Delete this admin?')) return;
    try {
        await fetch(`${API_BASE}/admins/${id}`, { method: 'DELETE' });
        loadAdmins();
    } catch (err) {
        console.error('Error deleting admin:', err);
    }
}

async function submitAdminForm(event) {
    event.preventDefault();
    const id = document.getElementById('adminId').value;
    const admin = {
        username: document.getElementById('adminUsername').value,
        password: document.getElementById('adminPassword').value,
        email: document.getElementById('adminEmail').value,
        role: document.getElementById('adminRole').value || null,
        lastLogin: null
    };
    try {
        let method = 'POST';
        let url = `${API_BASE}/admins`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/admins/${id}`;
        }
        const resp = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(admin)
        });
        if (resp.ok) {
            resetAdminForm();
            loadAdmins();
        } else {
            console.error('Failed to save admin', await resp.text());
        }
    } catch (err) {
        console.error('Error saving admin:', err);
    }
}

function resetAdminForm() {
    document.getElementById('adminId').value = '';
    document.getElementById('adminForm').reset();
}

document.getElementById('loadAdminsBtn').addEventListener('click', loadAdmins);
document.getElementById('adminForm').addEventListener('submit', submitAdminForm);
document.getElementById('resetAdminFormBtn').addEventListener('click', resetAdminForm);
window.addEventListener('load', loadAdmins);