import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({
    id: null,
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    hireDate: '',
    address: '',
    departmentId: '',
    managerId: ''
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const res = await axios.get(`${API_BASE}/employees`);
      setEmployees(res.data);
    } catch (error) {
      console.error('Error loading employees', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (emp) => {
    setForm({
      id: emp.id,
      firstName: emp.firstName || '',
      lastName: emp.lastName || '',
      email: emp.email || '',
      phone: emp.phone || '',
      hireDate: emp.hireDate || '',
      address: emp.address || '',
      departmentId: emp.department ? emp.department.id : '',
      managerId: emp.manager ? emp.manager.id : ''
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this employee?')) return;
    try {
      await axios.delete(`${API_BASE}/employees/${id}`);
      loadEmployees();
    } catch (error) {
      console.error('Error deleting employee', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // Build payload
    const payload = {
      firstName: form.firstName,
      lastName: form.lastName,
      email: form.email,
      phone: form.phone || null,
      hireDate: form.hireDate || null,
      address: form.address || null,
      department: form.departmentId ? { id: parseInt(form.departmentId) } : null,
      manager: form.managerId ? { id: parseInt(form.managerId) } : null
    };
    try {
      if (form.id) {
        await axios.put(`${API_BASE}/employees/${form.id}`, payload);
      } else {
        await axios.post(`${API_BASE}/employees`, payload);
      }
      resetForm();
      loadEmployees();
    } catch (error) {
      console.error('Error saving employee', error);
    }
  };

  const resetForm = () => {
    setForm({
      id: null,
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      hireDate: '',
      address: '',
      departmentId: '',
      managerId: ''
    });
  };

  return (
    <div>
      <h2>Employees</h2>
      <button onClick={loadEmployees}>Refresh</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Hire Date</th>
            <th>Department ID</th>
            <th>Manager ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.firstName}</td>
              <td>{emp.lastName}</td>
              <td>{emp.email}</td>
              <td>{emp.phone || ''}</td>
              <td>{emp.hireDate || ''}</td>
              <td>{emp.department ? emp.department.id : ''}</td>
              <td>{emp.manager ? emp.manager.id : ''}</td>
              <td>
                <button onClick={() => handleEdit(emp)}>Edit</button>{' '}
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Add / Edit Employee</h3>
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="id" value={form.id || ''} />
        <label>
          First Name:
          <input type="text" name="firstName" value={form.firstName} onChange={handleChange} required />
        </label>
        <label>
          Last Name:
          <input type="text" name="lastName" value={form.lastName} onChange={handleChange} required />
        </label>
        <label>
          Email:
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Phone:
          <input type="text" name="phone" value={form.phone} onChange={handleChange} />
        </label>
        <label>
          Hire Date:
          <input type="date" name="hireDate" value={form.hireDate} onChange={handleChange} />
        </label>
        <label>
          Address:
          <input type="text" name="address" value={form.address} onChange={handleChange} />
        </label>
        <label>
          Department ID:
          <input type="number" name="departmentId" value={form.departmentId} onChange={handleChange} />
        </label>
        <label>
          Manager ID:
          <input type="number" name="managerId" value={form.managerId} onChange={handleChange} />
        </label>
        <button type="submit">Submit</button>
        <button type="button" onClick={resetForm}>Reset</button>
      </form>
    </div>
  );
}

export default Employees;