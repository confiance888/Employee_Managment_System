import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function LeaveRequests() {
  const [requests, setRequests] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('PENDING');
  const [typeFilter, setTypeFilter] = useState('');
  const [form, setForm] = useState({ id: null, employeeId: '', adminId: '', startDate: '', endDate: '', leaveType: '', status: '', reason: '' });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');
  const [user] = useState(JSON.parse(localStorage.getItem('user')));

  useEffect(() => {
    loadRequests();
    loadEmployees();
  }, []);

  useEffect(() => {
    filterRequests();
  }, [requests, searchTerm, statusFilter, typeFilter]);

  const loadRequests = async () => {
    try {
      const res = await axios.get(`${API_BASE}/leave-requests`);
      setRequests(res.data);
    } catch (error) {
      console.error('Error loading leave requests', error);
    }
  };

  const loadEmployees = async () => {
    try {
      const res = await axios.get(`${API_BASE}/employees`);
      setEmployees(res.data);
    } catch (error) {
      console.error('Error loading employees', error);
    }
  };

  const filterRequests = () => {
    let filtered = requests;

    if (searchTerm) {
      filtered = filtered.filter(request => 
        request.employee && 
        (`${request.employee.firstName} ${request.employee.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
         request.employee.id.toString().includes(searchTerm))
      );
    }

    if (statusFilter) {
      filtered = filtered.filter(request => request.status === statusFilter);
    }

    if (typeFilter) {
      filtered = filtered.filter(request => request.leaveType === typeFilter);
    }

    setFilteredRequests(filtered);
  };

  const handleStatusUpdate = async (requestId, newStatus) => {
    try {
      await axios.put(`${API_BASE}/leave-requests/${requestId}/status?status=${newStatus}&adminId=${user.id}`);
      setMessage(`✅ Leave request ${newStatus.toLowerCase()} successfully!`);
      loadRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error updating leave request status.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (req) => {
    setForm({
      id: req.id,
      employeeId: req.employee ? req.employee.id : '',
      adminId: req.admin ? req.admin.id : '',
      startDate: req.startDate || '',
      endDate: req.endDate || '',
      leaveType: req.leaveType || '',
      status: req.status || '',
      reason: req.reason || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this leave request?')) return;
    try {
      await axios.delete(`${API_BASE}/leave-requests/${id}`);
      setMessage('✅ Leave request deleted successfully!');
      loadRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error deleting leave request.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      employee: { id: parseInt(form.employeeId) },
      admin: form.adminId ? { id: parseInt(form.adminId) } : null,
      startDate: form.startDate,
      endDate: form.endDate,
      leaveType: form.leaveType || null,
      status: form.status || null,
      reason: form.reason || null
    };
    try {
      if (form.id) {
        await axios.put(`${API_BASE}/leave-requests/${form.id}`, payload);
        setMessage('✅ Leave request updated successfully!');
      } else {
        await axios.post(`${API_BASE}/leave-requests`, payload);
        setMessage('✅ Leave request created successfully!');
      }
      resetForm();
      loadRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error saving leave request.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const resetForm = () => {
    setForm({ id: null, employeeId: '', adminId: '', startDate: '', endDate: '', leaveType: '', status: '', reason: '' });
    setShowForm(false);
  };

  const getEmployeeName = (employee) => {
    return employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown';
  };

  const getStatusColor = (status) => {
    switch(status?.toUpperCase()) {
      case 'APPROVED': return '#28a745';
      case 'REJECTED': return '#dc3545';
      case 'PENDING': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const getLeaveStats = () => {
    const pending = requests.filter(req => req.status === 'PENDING').length;
    const approved = requests.filter(req => req.status === 'APPROVED').length;
    const rejected = requests.filter(req => req.status === 'REJECTED').length;
    
    return { pending, approved, rejected, total: requests.length };
  };

  const stats = getLeaveStats();

  const styles = {
    container: {
      padding: '20px',
      maxWidth: '1400px',
      margin: '0 auto',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      padding: '30px',
      borderRadius: '12px',
      marginBottom: '30px',
      textAlign: 'center',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
    },
    statsContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '20px',
      marginBottom: '30px'
    },
    statCard: {
      backgroundColor: 'white',
      padding: '20px',
      borderRadius: '12px',
      textAlign: 'center',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      border: '1px solid #e9ecef'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '25px',
      marginBottom: '25px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      border: '1px solid #e9ecef'
    },
    filtersContainer: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
      gap: '15px',
      marginBottom: '20px',
      padding: '20px',
      backgroundColor: '#f8f9fa',
      borderRadius: '8px'
    },
    input: {
      padding: '10px',
      border: '1px solid #ddd',
      borderRadius: '6px',
      fontSize: '14px'
    },
    button: {
      padding: '10px 20px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '14px',
      transition: 'all 0.3s ease',
      margin: '5px'
    },
    primaryButton: {
      backgroundColor: '#007bff',
      color: 'white'
    },
    successButton: {
      backgroundColor: '#28a745',
      color: 'white'
    },
    dangerButton: {
      backgroundColor: '#dc3545',
      color: 'white'
    },
    warningButton: {
      backgroundColor: '#ffc107',
      color: '#212529'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px'
    },
    th: {
      backgroundColor: '#f8f9fa',
      padding: '15px',
      textAlign: 'left',
      borderBottom: '2px solid #dee2e6',
      fontWeight: '600'
    },
    td: {
      padding: '12px 15px',
      borderBottom: '1px solid #dee2e6'
    },
    form: {
      display: 'grid',
      gap: '15px',
      marginTop: '20px'
    },
    message: {
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '20px',
      textAlign: 'center',
      fontWeight: '600'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1>🏖️ Leave Request Management</h1>
        <p>Review and manage employee leave requests</p>
      </div>

      {message && (
        <div style={{...styles.message, backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da', color: message.includes('✅') ? '#155724' : '#721c24'}}>
          {message}
        </div>
      )}

      <div style={styles.statsContainer}>
        <div style={{...styles.statCard, borderLeft: '4px solid #ffc107'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#ffc107'}}>⏳ Pending</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.pending}</p>
        </div>
        <div style={{...styles.statCard, borderLeft: '4px solid #28a745'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#28a745'}}>✅ Approved</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.approved}</p>
        </div>
        <div style={{...styles.statCard, borderLeft: '4px solid #dc3545'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#dc3545'}}>❌ Rejected</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.rejected}</p>
        </div>
        <div style={{...styles.statCard, borderLeft: '4px solid #007bff'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#007bff'}}>📊 Total</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.total}</p>
        </div>
      </div>

      <div style={styles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>📋 Leave Requests</h3>
          <div>
            <button
              onClick={loadRequests}
              style={{...styles.button, backgroundColor: '#6c757d', color: 'white'}}
            >
              🔄 Refresh
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              style={{...styles.button, ...styles.primaryButton}}
            >
              {showForm ? '❌ Cancel' : '➕ Add Request'}
            </button>
          </div>
        </div>

        <div style={styles.filtersContainer}>
          <div>
            <label>Search Employee:</label>
            <input
              type="text"
              placeholder="Search by name or ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={styles.input}
            />
          </div>
          <div>
            <label>Filter by Status:</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              style={styles.input}
            >
              <option value="">All Status</option>
              <option value="PENDING">Pending</option>
              <option value="APPROVED">Approved</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>
          <div>
            <label>Filter by Type:</label>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              style={styles.input}
            >
              <option value="">All Types</option>
              <option value="SICK">Sick Leave</option>
              <option value="VACATION">Vacation</option>
              <option value="PERSONAL">Personal</option>
              <option value="EMERGENCY">Emergency</option>
            </select>
          </div>
          <div style={{display: 'flex', alignItems: 'end'}}>
            <button
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('PENDING');
                setTypeFilter('');
              }}
              style={{...styles.button, backgroundColor: '#6c757d', color: 'white'}}
            >
              🗑️ Clear Filters
            </button>
          </div>
        </div>

        {showForm && (
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h4>{form.id ? '✏️ Edit Leave Request' : '➕ Add New Leave Request'}</h4>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <label>Employee:</label>
                  <select
                    name="employeeId"
                    value={form.employeeId}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  >
                    <option value="">Select Employee</option>
                    {employees.map(emp => (
                      <option key={emp.id} value={emp.id}>
                        {emp.firstName} {emp.lastName} (ID: {emp.id})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label>Start Date:</label>
                  <input
                    type="date"
                    name="startDate"
                    value={form.startDate}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
                <div>
                  <label>End Date:</label>
                  <input
                    type="date"
                    name="endDate"
                    value={form.endDate}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
                <div>
                  <label>Leave Type:</label>
                  <select
                    name="leaveType"
                    value={form.leaveType}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select Type</option>
                    <option value="SICK">Sick Leave</option>
                    <option value="VACATION">Vacation</option>
                    <option value="PERSONAL">Personal</option>
                    <option value="EMERGENCY">Emergency</option>
                  </select>
                </div>
                <div>
                  <label>Status:</label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    style={styles.input}
                  >
                    <option value="">Select Status</option>
                    <option value="PENDING">Pending</option>
                    <option value="APPROVED">Approved</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </div>
              </div>
              <div>
                <label>Reason:</label>
                <textarea
                  name="reason"
                  value={form.reason}
                  onChange={handleChange}
                  placeholder="Reason for leave request..."
                  rows="3"
                  style={styles.input}
                />
              </div>
              <div style={{display: 'flex', gap: '10px', marginTop: '15px'}}>
                <button type="submit" style={{...styles.button, ...styles.successButton}}>
                  {form.id ? '💾 Update' : '➕ Create'}
                </button>
                <button type="button" onClick={resetForm} style={{...styles.button, backgroundColor: '#6c757d', color: 'white'}}>
                  ❌ Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>🏷️ ID</th>
              <th style={styles.th}>👤 Employee</th>
              <th style={styles.th}>📅 Start Date</th>
              <th style={styles.th}>📅 End Date</th>
              <th style={styles.th}>🏷️ Type</th>
              <th style={styles.th}>📊 Status</th>
              <th style={styles.th}>📝 Reason</th>
              <th style={styles.th}>⚙️ Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRequests.map((req) => (
              <tr key={req.id}>
                <td style={styles.td}>{req.id}</td>
                <td style={styles.td}>
                  <strong>{getEmployeeName(req.employee)}</strong>
                  <br />
                  <small style={{color: '#6c757d'}}>ID: {req.employee?.id}</small>
                </td>
                <td style={styles.td}>{req.startDate || '-'}</td>
                <td style={styles.td}>{req.endDate || '-'}</td>
                <td style={styles.td}>{req.leaveType || '-'}</td>
                <td style={styles.td}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    backgroundColor: getStatusColor(req.status) + '20',
                    color: getStatusColor(req.status),
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {req.status || 'PENDING'}
                  </span>
                </td>
                <td style={styles.td}>
                  <div style={{maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis'}}>
                    {req.reason || '-'}
                  </div>
                </td>
                <td style={styles.td}>
                  <div style={{display: 'flex', flexWrap: 'wrap', gap: '5px'}}>
                    {req.status === 'PENDING' && (
                      <>
                        <button
                          onClick={() => handleStatusUpdate(req.id, 'APPROVED')}
                          style={{...styles.button, ...styles.successButton, padding: '4px 8px', fontSize: '11px'}}
                        >
                          ✅ Approve
                        </button>
                        <button
                          onClick={() => handleStatusUpdate(req.id, 'REJECTED')}
                          style={{...styles.button, ...styles.dangerButton, padding: '4px 8px', fontSize: '11px'}}
                        >
                          ❌ Reject
                        </button>
                      </>
                    )}
                    <button
                      onClick={() => handleEdit(req)}
                      style={{...styles.button, ...styles.warningButton, padding: '4px 8px', fontSize: '11px'}}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(req.id)}
                      style={{...styles.button, ...styles.dangerButton, padding: '4px 8px', fontSize: '11px'}}
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredRequests.length === 0 && (
              <tr>
                <td colSpan="8" style={{...styles.td, textAlign: 'center', color: '#6c757d'}}>
                  No leave requests found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LeaveRequests;