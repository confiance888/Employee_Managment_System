import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import EmployeeDashboard from './EmployeeDashboard';
import AdminDashboard from './AdminDashboard';

function Home() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const userType = localStorage.getItem('userType');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return <div>Please log in to access the system.</div>;
  }

  return (
    <div>
      {userType === 'admin' ? <AdminDashboard /> : <EmployeeDashboard />}
    </div>
  );
}

export default Home;