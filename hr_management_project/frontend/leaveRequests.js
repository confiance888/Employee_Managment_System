const API_BASE = 'http://localhost:8080/api';

async function loadLeaveRequests() {
    try {
        const resp = await fetch(`${API_BASE}/leave-requests`);
        const leaves = await resp.json();
        renderLeaveRequests(leaves);
    } catch (err) {
        console.error('Error loading leave requests:', err);
    }
}

function renderLeaveRequests(leaves) {
    const tbody = document.querySelector('#leaveRequestsTable tbody');
    tbody.innerHTML = '';
    leaves.forEach(l => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${l.id}</td>
            <td>${l.employee ? l.employee.id : ''}</td>
            <td>${l.admin ? l.admin.id : ''}</td>
            <td>${l.startDate || ''}</td>
            <td>${l.endDate || ''}</td>
            <td>${l.leaveType || ''}</td>
            <td>${l.status || ''}</td>
            <td>${l.reason || ''}</td>
            <td>
                <button data-action="edit" data-id="${l.id}">Edit</button>
                <button data-action="delete" data-id="${l.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editLeaveRequest(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deleteLeaveRequest(btn.getAttribute('data-id')));
    });
}

async function editLeaveRequest(id) {
    try {
        const resp = await fetch(`${API_BASE}/leave-requests/${id}`);
        if (!resp.ok) return;
        const l = await resp.json();
        document.getElementById('leaveId').value = l.id;
        document.getElementById('leaveEmployeeId').value = l.employee ? l.employee.id : '';
        document.getElementById('leaveAdminId').value = l.admin ? l.admin.id : '';
        document.getElementById('leaveStartDate').value = l.startDate || '';
        document.getElementById('leaveEndDate').value = l.endDate || '';
        document.getElementById('leaveType').value = l.leaveType || '';
        document.getElementById('leaveStatus').value = l.status || '';
        document.getElementById('leaveReason').value = l.reason || '';
    } catch (err) {
        console.error('Error editing leave request:', err);
    }
}

async function deleteLeaveRequest(id) {
    if (!confirm('Delete this leave request?')) return;
    try {
        await fetch(`${API_BASE}/leave-requests/${id}`, { method: 'DELETE' });
        loadLeaveRequests();
    } catch (err) {
        console.error('Error deleting leave request:', err);
    }
}

async function submitLeaveForm(event) {
    event.preventDefault();
    const id = document.getElementById('leaveId').value;
    const leave = {
        employee: { id: parseInt(document.getElementById('leaveEmployeeId').value) },
        admin: null,
        startDate: document.getElementById('leaveStartDate').value,
        endDate: document.getElementById('leaveEndDate').value,
        leaveType: document.getElementById('leaveType').value || null,
        status: document.getElementById('leaveStatus').value || null,
        reason: document.getElementById('leaveReason').value || null
    };
    const adminId = document.getElementById('leaveAdminId').value;
    if (adminId) {
        leave.admin = { id: parseInt(adminId) };
    }
    try {
        let method = 'POST';
        let url = `${API_BASE}/leave-requests`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/leave-requests/${id}`;
        }
        const resp = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(leave)
        });
        if (resp.ok) {
            resetLeaveForm();
            loadLeaveRequests();
        } else {
            console.error('Failed to save leave request', await resp.text());
        }
    } catch (err) {
        console.error('Error saving leave request:', err);
    }
}

function resetLeaveForm() {
    document.getElementById('leaveId').value = '';
    document.getElementById('leaveForm').reset();
}

document.getElementById('loadLeavesBtn').addEventListener('click', loadLeaveRequests);
document.getElementById('leaveForm').addEventListener('submit', submitLeaveForm);
document.getElementById('resetLeaveFormBtn').addEventListener('click', resetLeaveForm);
window.addEventListener('load', loadLeaveRequests);