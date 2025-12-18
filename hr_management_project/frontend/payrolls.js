const API_BASE = 'http://localhost:8080/api';

async function loadPayrolls() {
    try {
        const resp = await fetch(`${API_BASE}/payrolls`);
        const payrolls = await resp.json();
        renderPayrolls(payrolls);
    } catch (err) {
        console.error('Error loading payrolls:', err);
    }
}

function renderPayrolls(payrolls) {
    const tbody = document.querySelector('#payrollsTable tbody');
    tbody.innerHTML = '';
    payrolls.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.id}</td>
            <td>${p.employee ? p.employee.id : ''}</td>
            <td>${p.payDate || ''}</td>
            <td>${p.amount || ''}</td>
            <td>${p.paymentMethod || ''}</td>
            <td>${p.status || ''}</td>
            <td>
                <button data-action="edit" data-id="${p.id}">Edit</button>
                <button data-action="delete" data-id="${p.id}">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('button[data-action="edit"]').forEach(btn => {
        btn.addEventListener('click', () => editPayroll(btn.getAttribute('data-id')));
    });
    tbody.querySelectorAll('button[data-action="delete"]').forEach(btn => {
        btn.addEventListener('click', () => deletePayroll(btn.getAttribute('data-id')));
    });
}

async function editPayroll(id) {
    try {
        const resp = await fetch(`${API_BASE}/payrolls/${id}`);
        if (!resp.ok) return;
        const p = await resp.json();
        document.getElementById('payrollId').value = p.id;
        document.getElementById('payrollEmployeeId').value = p.employee ? p.employee.id : '';
        document.getElementById('payrollPayDate').value = p.payDate || '';
        document.getElementById('payrollAmount').value = p.amount || '';
        document.getElementById('payrollMethod').value = p.paymentMethod || '';
        document.getElementById('payrollStatus').value = p.status || '';
    } catch (err) {
        console.error('Error editing payroll:', err);
    }
}

async function deletePayroll(id) {
    if (!confirm('Delete this payroll record?')) return;
    try {
        await fetch(`${API_BASE}/payrolls/${id}`, { method: 'DELETE' });
        loadPayrolls();
    } catch (err) {
        console.error('Error deleting payroll:', err);
    }
}

async function submitPayrollForm(event) {
    event.preventDefault();
    const id = document.getElementById('payrollId').value;
    const payroll = {
        employee: { id: parseInt(document.getElementById('payrollEmployeeId').value) },
        payDate: document.getElementById('payrollPayDate').value,
        amount: parseFloat(document.getElementById('payrollAmount').value),
        paymentMethod: document.getElementById('payrollMethod').value || null,
        status: document.getElementById('payrollStatus').value || null
    };
    try {
        let method = 'POST';
        let url = `${API_BASE}/payrolls`;
        if (id) {
            method = 'PUT';
            url = `${API_BASE}/payrolls/${id}`;
        }
        const resp = await fetch(url, {
            method: method,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payroll)
        });
        if (resp.ok) {
            resetPayrollForm();
            loadPayrolls();
        } else {
            console.error('Failed to save payroll', await resp.text());
        }
    } catch (err) {
        console.error('Error saving payroll:', err);
    }
}

function resetPayrollForm() {
    document.getElementById('payrollId').value = '';
    document.getElementById('payrollForm').reset();
}

document.getElementById('loadPayrollsBtn').addEventListener('click', loadPayrolls);
document.getElementById('payrollForm').addEventListener('submit', submitPayrollForm);
document.getElementById('resetPayrollFormBtn').addEventListener('click', resetPayrollForm);
window.addEventListener('load', loadPayrolls);