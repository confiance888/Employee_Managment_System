import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function Departments() {
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ id: null, departmentName: '', location: '', adminId: '' });

  useEffect(() => {
    loadDepartments();
  }, []);

  const loadDepartments = async () => {
    try {
      const res = await axios.get(`${API_BASE}/departments`);
      setDepartments(res.data);
    } catch (error) {
      console.error('Error loading departments', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (dept) => {
    setForm({
      id: dept.id,
      departmentName: dept.departmentName || '',
      location: dept.location || '',
      adminId: dept.admin ? dept.admin.id : ''
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this department?')) return;
    try {
      await axios.delete(`${API_BASE}/departments/${id}`);
      loadDepartments();
    } catch (error) {
      console.error('Error deleting department', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      departmentName: form.departmentName,
      location: form.location || null,
      admin: form.adminId ? { id: parseInt(form.adminId) } : null
    };
    try {
      if (form.id) {
        await axios.put(`${API_BASE}/departments/${form.id}`, payload);
      } else {
        await axios.post(`${API_BASE}/departments`, payload);
      }
      resetForm();
      loadDepartments();
    } catch (error) {
      console.error('Error saving department', error);
    }
  };

  const resetForm = () => {
    setForm({ id: null, departmentName: '', location: '', adminId: '' });
  };

  return (
    <div>
      <h2>Departments</h2>
      <button onClick={loadDepartments}>Refresh</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Location</th>
            <th>Admin ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {departments.map((dept) => (
            <tr key={dept.id}>
              <td>{dept.id}</td>
              <td>{dept.departmentName}</td>
              <td>{dept.location || ''}</td>
              <td>{dept.admin ? dept.admin.id : ''}</td>
              <td>
                <button onClick={() => handleEdit(dept)}>Edit</button>{' '}
                <button onClick={() => handleDelete(dept.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Add / Edit Department</h3>
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="id" value={form.id || ''} />
        <label>
          Name:
          <input type="text" name="departmentName" value={form.departmentName} onChange={handleChange} required />
        </label>
        <label>
          Location:
          <input type="text" name="location" value={form.location} onChange={handleChange} />
        </label>
        <label>
          Admin ID:
          <input type="number" name="adminId" value={form.adminId} onChange={handleChange} />
        </label>
        <button type="submit">Submit</button>
        <button type="button" onClick={resetForm}>Reset</button>
      </form>
    </div>
  );
}

export default Departments;