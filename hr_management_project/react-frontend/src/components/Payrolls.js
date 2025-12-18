import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function Payrolls() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadEmployeesWithStatus();
  }, []);

  const loadEmployeesWithStatus = async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API_BASE}/payrolls/employees-status`);
      setEmployees(res.data);
      setError('');
    } catch (error) {
      setError('Error loading employee payroll status');
      console.error('Error loading employee payroll status', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (employeeId, newStatus) => {
    try {
      await axios.put(`${API_BASE}/payrolls/employee/${employeeId}/status`, JSON.stringify(newStatus), {
        headers: { 'Content-Type': 'application/json' }
      });
      setSuccess(`Status updated to ${newStatus}`);
      loadEmployeesWithStatus();
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError('Error updating status');
      console.error('Error updating status', error);
      setTimeout(() => setError(''), 3000);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PAID': return '#87CEEB';
      case 'UNPAID': return '#D2B48C';
      case 'PENDING': return '#DDA0DD';
      default: return '#D2B48C';
    }
  };

  const styles = {
    container: {
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      backgroundColor: 'white',
      minHeight: '100vh'
    },
    header: {
      color: '#8B7355',
      marginBottom: '30px',
      textAlign: 'center',
      fontSize: '28px',
      fontWeight: 'bold'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      border: '1px solid #F5F5DC'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      marginTop: '20px',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    th: {
      backgroundColor: '#87CEEB',
      color: 'white',
      padding: '15px',
      textAlign: 'left',
      fontWeight: 'bold',
      fontSize: '14px'
    },
    td: {
      padding: '15px',
      borderBottom: '1px solid #F5F5DC'
    },
    statusBadge: {
      padding: '6px 12px',
      borderRadius: '20px',
      color: 'white',
      fontWeight: 'bold',
      fontSize: '12px',
      textTransform: 'uppercase'
    },
    button: {
      padding: '8px 16px',
      margin: '0 4px',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: 'bold',
      transition: 'all 0.3s ease'
    },
    refreshBtn: {
      backgroundColor: '#87CEEB',
      color: 'white',
      padding: '10px 20px',
      fontSize: '14px'
    },
    paidBtn: {
      backgroundColor: '#87CEEB',
      color: 'white'
    },
    unpaidBtn: {
      backgroundColor: '#D2B48C',
      color: 'white'
    },
    alert: {
      padding: '12px',
      borderRadius: '8px',
      marginBottom: '20px',
      fontWeight: 'bold'
    },
    alertSuccess: {
      backgroundColor: '#F0F8FF',
      color: '#4682B4',
      border: '1px solid #B0E0E6'
    },
    alertError: {
      backgroundColor: '#FFF8DC',
      color: '#CD853F',
      border: '1px solid #F5DEB3'
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Employee Payroll Management</h1>
      
      {error && <div style={{...styles.alert, ...styles.alertError}}>{error}</div>}
      {success && <div style={{...styles.alert, ...styles.alertSuccess}}>{success}</div>}
      
      <div style={styles.card}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '25px' }}>
          <h2 style={{ color: '#8B7355', margin: 0, fontSize: '20px' }}>Employee Payment Status</h2>
          <button 
            onClick={loadEmployeesWithStatus} 
            style={{...styles.button, ...styles.refreshBtn}}
            disabled={loading}
          >
            {loading ? '↻ Loading...' : '↻ Refresh'}
          </button>
        </div>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Employee ID</th>
                <th style={styles.th}>First Name</th>
                <th style={styles.th}>Last Name</th>
                <th style={styles.th}>Email</th>
                <th style={styles.th}>Payment Status</th>
                <th style={styles.th}>Admin Actions</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp, index) => (
                <tr key={emp.employeeId} style={{ backgroundColor: index % 2 === 0 ? '#F8F9FA' : 'white' }}>
                  <td style={styles.td}>{emp.employeeId}</td>
                  <td style={styles.td}>{emp.firstName}</td>
                  <td style={styles.td}>{emp.lastName}</td>
                  <td style={styles.td}>{emp.email}</td>
                  <td style={styles.td}>
                    <span style={{...styles.statusBadge, backgroundColor: getStatusColor(emp.status)}}>
                      {emp.status || 'UNPAID'}
                    </span>
                  </td>
                  <td style={styles.td}>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      <button 
                        onClick={() => handleStatusChange(emp.employeeId, 'PAID')}
                        style={{...styles.button, ...styles.paidBtn}}
                        disabled={emp.status === 'PAID'}
                      >
                        ✓ Mark Paid
                      </button>
                      <button 
                        onClick={() => handleStatusChange(emp.employeeId, 'UNPAID')}
                        style={{...styles.button, ...styles.unpaidBtn}}
                        disabled={emp.status === 'UNPAID'}
                      >
                        ✗ Mark Unpaid
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {employees.length === 0 && (
                <tr>
                  <td colSpan="6" style={{...styles.td, textAlign: 'center', color: '#D2B48C', fontStyle: 'italic'}}>
                    {loading ? 'Loading employees...' : 'No employees found'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Payrolls;