import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const userType = localStorage.getItem('userType');

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('userType');
    navigate('/login');
  };

  const styles = {
    nav: {
      backgroundColor: '#8B7355',
      padding: '0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    ul: {
      listStyle: 'none',
      margin: '0',
      padding: '0',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      maxWidth: '1200px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    li: {
      margin: '0'
    },
    link: {
      color: '#ffffff',
      textDecoration: 'none',
      padding: '15px 20px',
      display: 'block',
      transition: 'background-color 0.3s ease',
      fontWeight: '500'
    },
    activeLink: {
      backgroundColor: '#87CEEB',
      color: '#ffffff'
    },
    userSection: {
      display: 'flex',
      alignItems: 'center',
      padding: '10px 20px'
    },
    welcomeText: {
      color: '#ffffff',
      marginRight: '15px',
      fontSize: '14px'
    },
    logoutButton: {
      padding: '8px 16px',
      backgroundColor: '#D2B48C',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: '500',
      transition: 'background-color 0.3s ease'
    },
    menuSection: {
      display: 'flex',
      alignItems: 'center'
    }
  };

  if (!user) {
    return (
      <nav style={styles.nav}>
        <ul style={styles.ul}>
          <div style={styles.menuSection}>
            <li style={styles.li}>
              <NavLink 
                to="/login" 
                style={({ isActive }) => ({
                  ...styles.link,
                  ...(isActive ? styles.activeLink : {})
                })}
              >
                🔑 Login
              </NavLink>
            </li>
            <li style={styles.li}>
              <NavLink 
                to="/signup" 
                style={({ isActive }) => ({
                  ...styles.link,
                  ...(isActive ? styles.activeLink : {})
                })}
              >
                📝 Sign Up
              </NavLink>
            </li>
          </div>
        </ul>
      </nav>
    );
  }

  return (
    <nav style={styles.nav}>
      <ul style={styles.ul}>
        <div style={styles.menuSection}>
          {userType === 'employee' ? (
            <li style={styles.li}>
              <NavLink 
                to="/employee-dashboard" 
                style={({ isActive }) => ({
                  ...styles.link,
                  ...(isActive ? styles.activeLink : {})
                })}
              >
                🏠 My Dashboard
              </NavLink>
            </li>
          ) : (
            <>
              <li style={styles.li}>
                <NavLink 
                  to="/" 
                  end 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  🏠 Dashboard
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/employees" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  👥 Employees
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/departments" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  🏢 Departments
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/attendance" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  📊 Attendance
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/payrolls" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  💰 Payrolls
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/leave-requests" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  🏖️ Leave Requests
                </NavLink>
              </li>
              <li style={styles.li}>
                <NavLink 
                  to="/admins" 
                  style={({ isActive }) => ({
                    ...styles.link,
                    ...(isActive ? styles.activeLink : {})
                  })}
                >
                  🔒 Admins
                </NavLink>
              </li>
            </>
          )}
        </div>
        <div style={styles.userSection}>
          <span style={styles.welcomeText}>
            👋 Welcome, {user.firstName || user.username}!
          </span>
          <button 
            onClick={handleLogout} 
            style={styles.logoutButton}
            onMouseOver={(e) => e.target.style.backgroundColor = '#BC9A6A'}
            onMouseOut={(e) => e.target.style.backgroundColor = '#D2B48C'}
          >
            🚪 Logout
          </button>
        </div>
      </ul>
    </nav>
  );
}

export default Navbar;