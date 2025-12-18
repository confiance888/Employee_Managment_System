import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EmployeeDashboard = () => {
  const [user] = useState(JSON.parse(localStorage.getItem('user')));
  const [attendance, setAttendance] = useState([]);
  const [todayAttendance, setTodayAttendance] = useState(null);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [view, setView] = useState('attendance');
  const [attendanceView, setAttendanceView] = useState('daily');
  const [showLeaveForm, setShowLeaveForm] = useState(false);
  const [leaveForm, setLeaveForm] = useState({
    startDate: '',
    endDate: '',
    leaveType: 'SICK',
    reason: ''
  });
  const [checkInTime, setCheckInTime] = useState('');
  const [checkOutTime, setCheckOutTime] = useState('');
  const [showTimeModal, setShowTimeModal] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchAttendance();
    fetchLeaveRequests();
  }, []);

  useEffect(() => {
    checkTodayAttendance();
  }, [attendance]);

  const fetchAttendance = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/attendance/employee/${user.id}`);
      setAttendance(response.data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  const fetchLeaveRequests = async () => {
    try {
      const response = await axios.get(`http://localhost:8080/api/leave-requests/employee/${user.id}`);
      setLeaveRequests(response.data);
    } catch (error) {
      console.error('Error fetching leave requests:', error);
    }
  };

  const checkTodayAttendance = () => {
    const today = new Date().toISOString().split('T')[0];
    const todayRecord = attendance.find(record => record.date === today);
    setTodayAttendance(todayRecord);
  };

  const handleCheckIn = async () => {
    try {
      const timeData = checkInTime ? { checkInTime } : {};
      await axios.post(`http://localhost:8080/api/attendance/checkin/${user.id}`, timeData);
      setMessage(' Successfully checked in!');
      setCheckInTime('');
      setShowTimeModal(null);
      fetchAttendance();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(' Error checking in. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleCheckOut = async () => {
    try {
      const timeData = checkOutTime ? { checkOutTime } : {};
      await axios.put(`http://localhost:8080/api/attendance/checkout/${user.id}`, timeData);
      setMessage(' Successfully checked out!');
      setCheckOutTime('');
      setShowTimeModal(null);
      fetchAttendance();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage(' Error checking out. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    
    if (!leaveForm.startDate || !leaveForm.endDate || !leaveForm.reason) {
      setMessage(' Please fill in all required fields.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    
    if (new Date(leaveForm.startDate) > new Date(leaveForm.endDate)) {
      setMessage(' End date must be after start date.');
      setTimeout(() => setMessage(''), 3000);
      return;
    }
    
    try {
      const requestData = {
        startDate: leaveForm.startDate,
        endDate: leaveForm.endDate,
        leaveType: leaveForm.leaveType,
        reason: leaveForm.reason
      };
      
      await axios.post(`http://localhost:8080/api/leave-requests/employee/${user.id}`, requestData);
      setMessage('Leave request submitted successfully!');
      setShowLeaveForm(false);
      setLeaveForm({ startDate: '', endDate: '', leaveType: 'SICK', reason: '' });
      fetchLeaveRequests();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      console.error('Leave request error:', error);
      setMessage(' Error submitting leave request. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const getWeeklyAttendance = () => {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    return attendance.filter(record => new Date(record.date) >= oneWeekAgo);
  };

  const getMonthlyAttendance = () => {
    const oneMonthAgo = new Date();
    oneMonthAgo.setMonth(oneMonthAgo.getMonth() - 1);
    return attendance.filter(record => new Date(record.date) >= oneMonthAgo);
  };

  const getCurrentAttendance = () => {
    switch(attendanceView) {
      case 'weekly': return getWeeklyAttendance();
      case 'monthly': return getMonthlyAttendance();
      default: return attendance.slice(0, 5);
    }
  };

  const getStatusColor = (status) => {
    switch(status?.toUpperCase()) {
      case 'APPROVED': return '#28a745';
      case 'REJECTED': return '#dc3545';
      case 'PENDING': return '#ffc107';
      default: return '#6c757d';
    }
  };

  const styles = {
    container: {
      padding: '20px',
      maxWidth: '1200px',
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
    nav: {
      display: 'flex',
      gap: '10px',
      marginBottom: '30px',
      justifyContent: 'center'
    },
    navButton: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '25px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      fontSize: '14px'
    },
    card: {
      backgroundColor: 'white',
      borderRadius: '12px',
      padding: '25px',
      marginBottom: '25px',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
      border: '1px solid #e9ecef'
    },
    checkInCard: {
      background: 'linear-gradient(135deg, #84fab0 0%, #8fd3f4 100%)',
      color: 'white'
    },
    button: {
      padding: '12px 24px',
      border: 'none',
      borderRadius: '8px',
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
    input: {
      padding: '12px',
      border: '1px solid #ddd',
      borderRadius: '8px',
      fontSize: '14px'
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
        <h1> Welcome, {user.firstName} {user.lastName}!</h1>
        <p>Employee Dashboard - Manage your attendance and leave requests</p>
      </div>

      {message && (
        <div style={{...styles.message, backgroundColor: message.includes('✅') ? '#d4edda' : '#f8d7da', color: message.includes('✅') ? '#155724' : '#721c24'}}>
          {message}
        </div>
      )}

      <div style={styles.nav}>
        <button
          onClick={() => setView('attendance')}
          style={{
            ...styles.navButton,
            backgroundColor: view === 'attendance' ? '#007bff' : '#f8f9fa',
            color: view === 'attendance' ? 'white' : '#333'
          }}
        >
          📊 Attendance
        </button>
        <button
          onClick={() => setView('leave')}
          style={{
            ...styles.navButton,
            backgroundColor: view === 'leave' ? '#007bff' : '#f8f9fa',
            color: view === 'leave' ? 'white' : '#333'
          }}
        >
           Leave Requests
        </button>
      </div>

      {view === 'attendance' && (
        <>
          <div style={{...styles.card, ...styles.checkInCard}}>
            <h3> Daily Check-In/Out</h3>
            <div style={{ display: 'flex', gap: '15px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <button
                onClick={() => setShowTimeModal('checkin')}
                disabled={todayAttendance && todayAttendance.checkIn}
                style={{
                  ...styles.button,
                  backgroundColor: todayAttendance && todayAttendance.checkIn ? '#6c757d' : '#28a745',
                  color: 'white',
                  opacity: todayAttendance && todayAttendance.checkIn ? 0.6 : 1
                }}
              >
                ✅ Check In
              </button>
              <button
                onClick={() => setShowTimeModal('checkout')}
                disabled={!todayAttendance || !todayAttendance.checkIn || todayAttendance.checkOut}
                style={{
                  ...styles.button,
                  backgroundColor: (!todayAttendance || !todayAttendance.checkIn || todayAttendance.checkOut) ? '#6c757d' : '#dc3545',
                  color: 'white',
                  opacity: (!todayAttendance || !todayAttendance.checkIn || todayAttendance.checkOut) ? 0.6 : 1
                }}
              >
                 Check Out
              </button>
            </div>
            {todayAttendance && (
              <div style={{ backgroundColor: 'rgba(255,255,255,0.2)', padding: '15px', borderRadius: '8px' }}>
                <p><strong> Today's Status:</strong> {todayAttendance.status}</p>
                <p><strong> Check In:</strong> {todayAttendance.checkIn || 'Not checked in'}</p>
                <p><strong> Check Out:</strong> {todayAttendance.checkOut || 'Not checked out'}</p>
              </div>
            )}
          </div>

          <div style={styles.card}>
            <h3> Attendance History</h3>
            <div style={{ marginBottom: '20px' }}>
              <button
                onClick={() => setAttendanceView('daily')}
                style={{
                  ...styles.button,
                  backgroundColor: attendanceView === 'daily' ? '#007bff' : '#f8f9fa',
                  color: attendanceView === 'daily' ? 'white' : '#333'
                }}
              >
                Today
              </button>
              <button
                onClick={() => setAttendanceView('weekly')}
                style={{
                  ...styles.button,
                  backgroundColor: attendanceView === 'weekly' ? '#007bff' : '#f8f9fa',
                  color: attendanceView === 'weekly' ? 'white' : '#333'
                }}
              >
                Weekly
              </button>
              <button
                onClick={() => setAttendanceView('monthly')}
                style={{
                  ...styles.button,
                  backgroundColor: attendanceView === 'monthly' ? '#007bff' : '#f8f9fa',
                  color: attendanceView === 'monthly' ? 'white' : '#333'
                }}
              >
                Monthly
              </button>
            </div>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}> Date</th>
                  <th style={styles.th}> Check In</th>
                  <th style={styles.th}> Check Out</th>
                  <th style={styles.th}> Status</th>
                </tr>
              </thead>
              <tbody>
                {getCurrentAttendance().map(record => (
                  <tr key={record.id}>
                    <td style={styles.td}>{record.date}</td>
                    <td style={styles.td}>{record.checkIn || '-'}</td>
                    <td style={styles.td}>{record.checkOut || '-'}</td>
                    <td style={styles.td}>
                      <span style={{ 
                        padding: '4px 8px', 
                        borderRadius: '12px', 
                        backgroundColor: record.status === 'Present' ? '#d4edda' : '#f8d7da',
                        color: record.status === 'Present' ? '#155724' : '#721c24',
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {view === 'leave' && (
        <>
          <div style={styles.card}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3> My Leave Requests</h3>
              <button
                onClick={() => setShowLeaveForm(!showLeaveForm)}
                style={{
                  ...styles.button,
                  ...styles.primaryButton
                }}
              >
                {showLeaveForm ? ' Cancel' : ' New Request'}
              </button>
            </div>

            {showLeaveForm && (
              <div style={{ backgroundColor: '#f8f9fa', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
                <h4> Submit Leave Request</h4>
                <form onSubmit={handleLeaveSubmit} style={styles.form}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
                    <div>
                      <label>Start Date:</label>
                      <input
                        type="date"
                        value={leaveForm.startDate}
                        onChange={(e) => setLeaveForm({...leaveForm, startDate: e.target.value})}
                        required
                        style={styles.input}
                      />
                    </div>
                    <div>
                      <label>End Date:</label>
                      <input
                        type="date"
                        value={leaveForm.endDate}
                        onChange={(e) => setLeaveForm({...leaveForm, endDate: e.target.value})}
                        required
                        style={styles.input}
                      />
                    </div>
                  </div>
                  <div>
                    <label>Leave Type:</label>
                    <select
                      value={leaveForm.leaveType}
                      onChange={(e) => setLeaveForm({...leaveForm, leaveType: e.target.value})}
                      style={styles.input}
                    >
                      <option value="SICK">Sick Leave</option>
                      <option value="VACATION">Vacation</option>
                      <option value="PERSONAL">Personal</option>
                      <option value="EMERGENCY">Emergency</option>
                    </select>
                  </div>
                  <div>
                    <label>Reason:</label>
                    <textarea
                      value={leaveForm.reason}
                      onChange={(e) => setLeaveForm({...leaveForm, reason: e.target.value})}
                      placeholder="Please provide a reason for your leave request..."
                      rows="3"
                      style={styles.input}
                      required
                    />
                  </div>
                  <button type="submit" style={{...styles.button, ...styles.successButton}}>
                     Submit Request
                  </button>
                </form>
              </div>
            )}

            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}> Start Date</th>
                  <th style={styles.th}> End Date</th>
                  <th style={styles.th}> Type</th>
                  <th style={styles.th}> Status</th>
                  <th style={styles.th}> Reason</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map(request => (
                  <tr key={request.id}>
                    <td style={styles.td}>{request.startDate}</td>
                    <td style={styles.td}>{request.endDate}</td>
                    <td style={styles.td}>{request.leaveType}</td>
                    <td style={styles.td}>
                      <span style={{
                        padding: '4px 8px',
                        borderRadius: '12px',
                        backgroundColor: getStatusColor(request.status) + '20',
                        color: getStatusColor(request.status),
                        fontSize: '12px',
                        fontWeight: '600'
                      }}>
                        {request.status || 'PENDING'}
                      </span>
                    </td>
                    <td style={styles.td}>{request.reason}</td>
                  </tr>
                ))}
                {leaveRequests.length === 0 && (
                  <tr>
                    <td colSpan="5" style={{...styles.td, textAlign: 'center', color: '#6c757d'}}>
                      No leave requests found. Click "New Request" to submit your first request.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Time Selection Modal */}
      {showTimeModal && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0,0,0,0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: '30px',
            borderRadius: '12px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
            minWidth: '300px'
          }}>
            <h3>Select {showTimeModal === 'checkin' ? 'Check-in' : 'Check-out'} Time</h3>
            <input
              type="time"
              value={showTimeModal === 'checkin' ? checkInTime : checkOutTime}
              onChange={(e) => showTimeModal === 'checkin' ? setCheckInTime(e.target.value) : setCheckOutTime(e.target.value)}
              style={{
                ...styles.input,
                marginBottom: '20px',
                fontSize: '16px'
              }}
            />
            <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
              <button
                onClick={() => {
                  setShowTimeModal(null);
                  setCheckInTime('');
                  setCheckOutTime('');
                }}
                style={{
                  ...styles.button,
                  backgroundColor: '#6c757d',
                  color: 'white'
                }}
              >
                Cancel
              </button>
              <button
                onClick={showTimeModal === 'checkin' ? handleCheckIn : handleCheckOut}
                style={{
                  ...styles.button,
                  backgroundColor: showTimeModal === 'checkin' ? '#28a745' : '#dc3545',
                  color: 'white'
                }}
              >
                {showTimeModal === 'checkin' ? '✅ Check In' : '🚪 Check Out'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EmployeeDashboard;