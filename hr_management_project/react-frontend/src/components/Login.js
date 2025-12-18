import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [userType, setUserType] = useState('employee');
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const endpoint = userType === 'admin' ? '/api/auth/admin/login' : '/api/auth/employee/login';
      const credentials = userType === 'admin' 
        ? { username: formData.username, password: formData.password }
        : { email: formData.email, password: formData.password };

      const response = await axios.post(`http://localhost:8080${endpoint}`, credentials);
      
      if (response.data.success) {
        localStorage.setItem('user', JSON.stringify(response.data.user));
        localStorage.setItem('userType', response.data.role);
        
        // Redirect based on user type
        if (response.data.role === 'employee') {
          navigate('/employee-dashboard');
        } else {
          navigate('/');
        }
      }
    } catch (error) {
      setError('Invalid credentials. Please try again.');
    }
  };

  const styles = {
    container: {
      maxWidth: '400px',
      margin: '50px auto',
      padding: '25px',
      border: '1px solid #F5F5DC',
      borderRadius: '12px',
      backgroundColor: 'white',
      boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
      fontFamily: 'Arial, sans-serif'
    },
    header: {
      color: '#8B7355',
      textAlign: 'center',
      marginBottom: '25px',
      fontSize: '24px',
      fontWeight: 'bold'
    },
    radioGroup: {
      marginBottom: '25px',
      padding: '15px',
      backgroundColor: '#FFF8DC',
      borderRadius: '8px',
      border: '1px solid #F5F5DC'
    },
    radioLabel: {
      marginRight: '20px',
      color: '#8B7355',
      fontWeight: 'bold'
    },
    formGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      color: '#8B7355',
      fontWeight: 'bold'
    },
    input: {
      width: '100%',
      padding: '12px',
      marginTop: '5px',
      border: '1px solid #F5DEB3',
      borderRadius: '6px',
      fontSize: '14px',
      boxSizing: 'border-box'
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#87CEEB',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease'
    },
    link: {
      textAlign: 'center',
      marginTop: '20px',
      color: '#8B7355'
    },
    linkAnchor: {
      color: '#87CEEB',
      textDecoration: 'none',
      fontWeight: 'bold'
    },
    alert: {
      padding: '12px',
      borderRadius: '6px',
      marginBottom: '15px',
      fontWeight: 'bold',
      backgroundColor: '#FFF8DC',
      color: '#CD853F',
      border: '1px solid #F5DEB3'
    }
  };

  return (
    <div style={{ backgroundColor: 'white', minHeight: '100vh', padding: '20px' }}>
      <div style={styles.container}>
        <h2 style={styles.header}>Login</h2>
        
        <div style={styles.radioGroup}>
          <label style={styles.radioLabel}>
            <input
              type="radio"
              value="employee"
              checked={userType === 'employee'}
              onChange={(e) => setUserType(e.target.value)}
              style={{ marginRight: '8px' }}
            />
            Employee
          </label>
          <label style={styles.radioLabel}>
            <input
              type="radio"
              value="admin"
              checked={userType === 'admin'}
              onChange={(e) => setUserType(e.target.value)}
              style={{ marginRight: '8px' }}
            />
            Admin
          </label>
        </div>

        <form onSubmit={handleSubmit}>
          {userType === 'admin' ? (
            <div style={styles.formGroup}>
              <label style={styles.label}>Username:</label>
              <input
                type="text"
                name="username"
                value={formData.username}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          ) : (
            <div style={styles.formGroup}>
              <label style={styles.label}>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                style={styles.input}
              />
            </div>
          )}

          <div style={styles.formGroup}>
            <label style={styles.label}>Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              style={styles.input}
            />
          </div>

          {error && <div style={styles.alert}>{error}</div>}

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.link}>
          Don't have an account? <a href="/signup" style={styles.linkAnchor}>Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;