import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import Login from './components/Login';
import Signup from './components/Signup';
import Employees from './components/Employees';
import Departments from './components/Departments';
import Attendance from './components/Attendance';
import Payrolls from './components/Payrolls';
import LeaveRequests from './components/LeaveRequests';
import Admins from './components/Admins';
import EmployeeDashboard from './components/EmployeeDashboard';
import NotFound from './components/NotFound';

function App() {
  return (
    <Router>
      <div className="app">
        <header>
          <h1>HR Management System</h1>
        </header>
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/employee-dashboard" element={<EmployeeDashboard />} />
            <Route path="/employees" element={<Employees />} />
            <Route path="/departments" element={<Departments />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/payrolls" element={<Payrolls />} />
            <Route path="/leave-requests" element={<LeaveRequests />} />
            <Route path="/admins" element={<Admins />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;