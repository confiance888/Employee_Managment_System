import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function Attendance() {
  const [records, setRecords] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [filteredRecords, setFilteredRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [form, setForm] = useState({ id: null, employeeId: '', date: '', checkIn: '', checkOut: '', status: '' });
  const [showForm, setShowForm] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadRecords();
    loadEmployees();
  }, []);

  useEffect(() => {
    filterRecords();
  }, [records, searchTerm, dateFilter, statusFilter]);

  const loadRecords = async () => {
    try {
      const res = await axios.get(`${API_BASE}/attendance`);
      setRecords(res.data);
    } catch (error) {
      console.error('Error loading attendance', error);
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

  const filterRecords = () => {
    let filtered = records;

    if (searchTerm) {
      filtered = filtered.filter(record => 
        record.employee && 
        (`${record.employee.firstName} ${record.employee.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
         record.employee.id.toString().includes(searchTerm))
      );
    }

    if (dateFilter) {
      filtered = filtered.filter(record => record.date === dateFilter);
    }

    if (statusFilter) {
      filtered = filtered.filter(record => record.status === statusFilter);
    }

    setFilteredRecords(filtered);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (rec) => {
    setForm({
      id: rec.id,
      employeeId: rec.employee ? rec.employee.id : '',
      date: rec.date || '',
      checkIn: rec.checkIn || '',
      checkOut: rec.checkOut || '',
      status: rec.status || ''
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this attendance record?')) return;
    try {
      await axios.delete(`${API_BASE}/attendance/${id}`);
      setMessage('✅ Attendance record deleted successfully!');
      loadRecords();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error deleting attendance record.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      employee: { id: parseInt(form.employeeId) },
      date: form.date,
      checkIn: form.checkIn || null,
      checkOut: form.checkOut || null,
      status: form.status || null
    };
    try {
      if (form.id) {
        await axios.put(`${API_BASE}/attendance/${form.id}`, payload);
        setMessage('✅ Attendance record updated successfully!');
      } else {
        await axios.post(`${API_BASE}/attendance`, payload);
        setMessage('✅ Attendance record created successfully!');
      }
      resetForm();
      loadRecords();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('❌ Error saving attendance record.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const resetForm = () => {
    setForm({ id: null, employeeId: '', date: '', checkIn: '', checkOut: '', status: '' });
    setShowForm(false);
  };

  const getEmployeeName = (employee) => {
    return employee ? `${employee.firstName} ${employee.lastName}` : 'Unknown';
  };

  const getTodayAttendance = () => {
    const today = new Date().toISOString().split('T')[0];
    return records.filter(record => record.date === today);
  };

  const getAttendanceStats = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecords = records.filter(record => record.date === today);
    const present = todayRecords.filter(record => record.status === 'Present').length;
    const absent = employees.length - present;
    
    return { present, absent, total: employees.length };
  };

  const stats = getAttendanceStats();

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
        <h1>📊 Employee Attendance Management</h1>
        <p>Monitor and manage employee attendance records</p>
      </div>

      {message && (
        <div style={{...styles.message, backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da', color: message.includes('✅') ? '#155724' : '#721c24'}}>
          {message}
        </div>
      )}

      <div style={styles.statsContainer}>
        <div style={{...styles.statCard, borderLeft: '4px solid #28a745'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#28a745'}}>✅ Present Today</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.present}</p>
        </div>
        <div style={{...styles.statCard, borderLeft: '4px solid #dc3545'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#dc3545'}}>❌ Absent Today</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.absent}</p>
        </div>
        <div style={{...styles.statCard, borderLeft: '4px solid #007bff'}}>
          <h3 style={{margin: '0 0 10px 0', color: '#007bff'}}>👥 Total Employees</h3>
          <p style={{fontSize: '2em', margin: '0', fontWeight: 'bold'}}>{stats.total}</p>
        </div>
      </div>

      <div style={styles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h3>📋 Attendance Records</h3>
          <div>
            <button
              onClick={loadRecords}
              style={{...styles.button, backgroundColor: '#6c757d', color: 'white'}}
            >
              🔄 Refresh
            </button>
            <button
              onClick={() => setShowForm(!showForm)}
              style={{...styles.button, ...styles.primaryButton}}
            >
              {showForm ? '❌ Cancel' : '➕ Add Record'}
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
            <label>Filter by Date:</label>
            <input
              type="date"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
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
              <option value="Present">Present</option>
              <option value="Absent">Absent</option>
              <option value="Late">Late</option>
            </select>
          </div>
          <div style={{display: 'flex', alignItems: 'end'}}>
            <button
              onClick={() => {
                setSearchTerm('');
                setDateFilter('');
                setStatusFilter('');
              }}
              style={{...styles.button, backgroundColor: '#6c757d', color: 'white'}}
            >
              🗑️ Clear Filters
            </button>
          </div>
        </div>

        {showForm && (
          <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
            <h4>{form.id ? '✏️ Edit Attendance Record' : '➕ Add New Attendance Record'}</h4>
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
                  <label>Date:</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    style={styles.input}
                  />
                </div>
                <div>
                  <label>Check In:</label>
                  <input
                    type="time"
                    name="checkIn"
                    value={form.checkIn}
                    onChange={handleChange}
                    style={styles.input}
                  />
                </div>
                <div>
                  <label>Check Out:</label>
                  <input
                    type="time"
                    name="checkOut"
                    value={form.checkOut}
                    onChange={handleChange}
                    style={styles.input}
                  />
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
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Late">Late</option>
                  </select>
                </div>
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
              <th style={styles.th}>📅 Date</th>
              <th style={styles.th}>🕘 Check In</th>
              <th style={styles.th}>🕕 Check Out</th>
              <th style={styles.th}>📊 Status</th>
              <th style={styles.th}>⚙️ Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredRecords.map((rec) => (
              <tr key={rec.id}>
                <td style={styles.td}>{rec.id}</td>
                <td style={styles.td}>
                  <strong>{getEmployeeName(rec.employee)}</strong>
                  <br />
                  <small style={{color: '#6c757d'}}>ID: {rec.employee?.id}</small>
                </td>
                <td style={styles.td}>{rec.date || '-'}</td>
                <td style={styles.td}>{rec.checkIn || '-'}</td>
                <td style={styles.td}>{rec.checkOut || '-'}</td>
                <td style={styles.td}>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '12px',
                    backgroundColor: rec.status === 'Present' ? '#d4edda' : rec.status === 'Late' ? '#fff3cd' : '#f8d7da',
                    color: rec.status === 'Present' ? '#155724' : rec.status === 'Late' ? '#856404' : '#721c24',
                    fontSize: '12px',
                    fontWeight: '600'
                  }}>
                    {rec.status || 'Unknown'}
                  </span>
                </td>
                <td style={styles.td}>
                  <button
                    onClick={() => handleEdit(rec)}
                    style={{...styles.button, backgroundColor: '#ffc107', color: '#212529', padding: '5px 10px', fontSize: '12px'}}
                  >
                    ✏️ Edit
                  </button>
                  <button
                    onClick={() => handleDelete(rec.id)}
                    style={{...styles.button, ...styles.dangerButton, padding: '5px 10px', fontSize: '12px'}}
                  >
                    🗑️ Delete
                  </button>
                </td>
              </tr>
            ))}
            {filteredRecords.length === 0 && (
              <tr>
                <td colSpan="7" style={{...styles.td, textAlign: 'center', color: '#6c757d'}}>
                  No attendance records found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Attendance;