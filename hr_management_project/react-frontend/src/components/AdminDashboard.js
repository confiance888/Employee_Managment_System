import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [payrolls, setPayrolls] = useState([]);
  const [activeTab, setActiveTab] = useState('employees');

  useEffect(() => {
    fetchEmployees();
    fetchAttendance();
    fetchPayrolls();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/attendance');
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchPayrolls = async () => {
    try {
      const response = await axios.get('http://localhost:8080/api/payrolls');
      setPayrolls(response.data);
    } catch (error) {
      console.error('Error fetching payrolls:', error);
    }
  };

  const getEmployeeAttendance = (employeeId) => {
    return attendance.filter(record => record.employee && record.employee.id === employeeId);
  };

  const getEmployeePayroll = (employeeId) => {
    return payrolls.find(payroll => payroll.employee && payroll.employee.id === employeeId);
  };

  const styles = {
    container: {
      padding: '20px',
      backgroundColor: 'white',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
     
    },
    header: {
      color: '#8B7355',
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '30px',
      textAlign: 'center'
    },
    tabContainer: {
      marginBottom: '30px',
      textAlign: 'center'
    },
    tabButton: {
      padding: '12px 24px',
      marginRight: '10px',
      border: '1px solid #F5F5DC',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold',
      transition: 'all 0.3s ease'
    },
    activeTab: {
      backgroundColor: '#87CEEB',
      color: 'white'
    },
    inactiveTab: {
      backgroundColor: 'white',
      color: '#8B7355'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '25px',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      border: '1px solid #F5F5DC'
    },
    sectionHeader: {
      color: '#8B7355',
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '20px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      borderRadius: '8px',
      overflow: 'hidden'
    },
    th: {
      padding: '15px',
      backgroundColor: '#87CEEB',
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'left'
    },
    td: {
      padding: '12px 15px',
      borderBottom: '1px solid #F5F5DC'
    },
    evenRow: {
      backgroundColor: '#F8F9FA'
    },
    oddRow: {
      backgroundColor: 'white'
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.header}>HR Admin Dashboard</h2>
      
      <div style={styles.tabContainer}>
        <button 
          onClick={() => setActiveTab('employees')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'employees' ? styles.activeTab : styles.inactiveTab)
          }}
        >
           Employees
        </button>
        <button 
          onClick={() => setActiveTab('attendance')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'attendance' ? styles.activeTab : styles.inactiveTab)
          }}
        >
           Attendance
        </button>
        <button 
          onClick={() => setActiveTab('payroll')}
          style={{
            ...styles.tabButton,
            ...(activeTab === 'payroll' ? styles.activeTab : styles.inactiveTab)
          }}
        >
           Payroll
        </button>
      </div>

      {activeTab === 'employees' && (
        <div style={styles.card}>
          <h3 style={styles.sectionHeader}>All Employees</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>ID</th>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Email</th>
                  <th style={styles.th}>Phone</th>
                  <th style={styles.th}>Hire Date</th>
                  <th style={styles.th}>Department</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((employee, index) => (
                  <tr key={employee.id} style={index % 2 === 0 ? styles.evenRow : styles.oddRow}>
                    <td style={styles.td}>{employee.id}</td>
                    <td style={styles.td}>
                      {employee.firstName} {employee.lastName}
                    </td>
                    <td style={styles.td}>{employee.email}</td>
                    <td style={styles.td}>{employee.phone || 'N/A'}</td>
                    <td style={styles.td}>{employee.hireDate || 'N/A'}</td>
                    <td style={styles.td}>
                      {employee.department ? employee.department.name : 'N/A'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'attendance' && (
        <div style={styles.card}>
          <h3 style={styles.sectionHeader}>Employee Attendance Records</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Employee</th>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Check In</th>
                  <th style={styles.th}>Check Out</th>
                  <th style={styles.th}>Status</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record, index) => (
                  <tr key={record.id} style={index % 2 === 0 ? styles.evenRow : styles.oddRow}>
                    <td style={styles.td}>
                      {record.employee ? `${record.employee.firstName} ${record.employee.lastName}` : 'N/A'}
                    </td>
                    <td style={styles.td}>{record.date || 'N/A'}</td>
                    <td style={styles.td}>{record.checkIn || '-'}</td>
                    <td style={styles.td}>{record.checkOut || '-'}</td>
                    <td style={styles.td}>{record.status || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'payroll' && (
        <div style={styles.card}>
          <h3 style={styles.sectionHeader}>Employee Payroll Management</h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Employee</th>
                  <th style={styles.th}>Amount</th>
                  <th style={styles.th}>Payment Method</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}>Pay Date</th>
                </tr>
              </thead>
              <tbody>
                {payrolls.map((payroll, index) => (
                  <tr key={payroll.id} style={index % 2 === 0 ? styles.evenRow : styles.oddRow}>
                    <td style={styles.td}>
                      {payroll.employee ? `${payroll.employee.firstName} ${payroll.employee.lastName}` : 'N/A'}
                    </td>
                    <td style={styles.td}>${payroll.amount || '0.00'}</td>
                    <td style={styles.td}>{payroll.paymentMethod || 'N/A'}</td>
                    <td style={styles.td}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        color: 'white',
                        backgroundColor: payroll.status === 'PAID' ? '#87CEEB' : '#D2B48C'
                      }}>
                        {payroll.status || 'UNPAID'}
                      </span>
                    </td>
                    <td style={styles.td}>{payroll.payDate || 'N/A'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;