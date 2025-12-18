const API_BASE = 'http://localhost:8080/api';

async function loadAttendance() {
    try {
        const resp = await fetch(`${API_BASE}/attendance`);
        const data = await resp.json();
        renderAttendance(data);
    } catch (err) {
        console.error('Error loading attendance:', err);
    }
}

function renderAttendance(records) {
    const tbody = document.querySelector('#attendanceTable tbody');
    tbody.innerHTML = '';
    records.forEach(rec => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${rec.id}</td>
            <td>${rec.employee ? rec.employee.id : ''}</td>
            <td>${rec.date || ''}</td>
            <td>${rec.checkIn || ''}</td>
            <td>${rec.checkOut || ''}</td>
            <td>${rec.status || ''}</td>
            <td>
                <button data-action="edit" data-id="${rec.id}">Edit</button>
                <button data-action="delete" data-id="${rec.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editAttendance(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deleteAttendance(btn.getAttribute('data-id')));
    });
}

async function editAttendance(id) {
    try {
        const resp = await fetch(`${API_BASE}/attendance/${id}`);
        if (!resp.ok) return;
        const rec = await resp.json();
        document.getElementById('attendanceId').value = rec.id;
        document.getElementById('attendanceEmployeeId').value = rec.employee ? rec.employee.id : '';
        document.getElementById('attendanceDate').value = rec.date || '';
        document.getElementById('attendanceCheckIn').value = rec.checkIn || '';
        document.getElementById('attendanceCheckOut').value = rec.checkOut || '';
        document.getElementById('attendanceStatus').value = rec.status || '';
    } catch (err) {
        console.error('Error editing attendance:', err);
    }
}

async function deleteAttendance(id) {
    if (!confirm('Delete this attendance record?')) return;
    try {
        await fetch(`${API_BASE}/attendance/${id}`, { method: 'DELETE' });
        loadAttendance();
    } catch (err) {
        console.error('Error deleting attendance:', err);
    }
}

async function submitAttendanceForm(event) {
    event.preventDefault();
    const id = document.getElementById('attendanceId').value;
    const record = {
        employee: { id: parseInt(document.getElementById('attendanceEmployeeId').value) },
        date: document.getElementById('attendanceDate').value,
        checkIn: document.getElementById('attendanceCheckIn').value || null,
        checkOut: document.getElementById('attendanceCheckOut').value || null,
        status: document.getElementById('attendanceStatus').value || null
    };
    try {
        let method = 'POST';
        let url = `${API_BASE}/attendance`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/attendance/${id}`;
        }
        const resp = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(record)
        });
        if (resp.ok) {
            resetAttendanceForm();
            loadAttendance();
        } else {
            console.error('Failed to save attendance', await resp.text());
        }
    } catch (err) {
        console.error('Error saving attendance:', err);
    }
}

function resetAttendanceForm() {
    document.getElementById('attendanceId').value = '';
    document.getElementById('attendanceForm').reset();
}

document.getElementById('loadAttendanceBtn').addEventListener('click', loadAttendance);
document.getElementById('attendanceForm').addEventListener('submit', submitAttendanceForm);
document.getElementById('resetAttendanceFormBtn').addEventListener('click', resetAttendanceForm);
window.addEventListener('load', loadAttendance);