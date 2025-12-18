import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';

function Admins() {
  const [admins, setAdmins] = useState([]);
  const [form, setForm] = useState({ id: null, username: '', password: '', email: '', role: '' });

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    try {
      const res = await axios.get(`${API_BASE}/admins`);
      setAdmins(res.data);
    } catch (error) {
      console.error('Error loading admins', error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleEdit = (admin) => {
    setForm({
      id: admin.id,
      username: admin.username || '',
      password: admin.password || '',
      email: admin.email || '',
      role: admin.role || ''
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this admin?')) return;
    try {
      await axios.delete(`${API_BASE}/admins/${id}`);
      loadAdmins();
    } catch (error) {
      console.error('Error deleting admin', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      username: form.username,
      password: form.password,
      email: form.email,
      role: form.role || null,
      lastLogin: null
    };
    try {
      if (form.id) {
        await axios.put(`${API_BASE}/admins/${form.id}`, payload);
      } else {
        await axios.post(`${API_BASE}/admins`, payload);
      }
      resetForm();
      loadAdmins();
    } catch (error) {
      console.error('Error saving admin', error);
    }
  };

  const resetForm = () => {
    setForm({ id: null, username: '', password: '', email: '', role: '' });
  };

  return (
    <div>
      <h2>Admins</h2>
      <button onClick={loadAdmins}>Refresh</button>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Username</th>
            <th>Email</th>
            <th>Role</th>
            <th>Last Login</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {admins.map((admin) => (
            <tr key={admin.id}>
              <td>{admin.id}</td>
              <td>{admin.username || ''}</td>
              <td>{admin.email || ''}</td>
              <td>{admin.role || ''}</td>
              <td>{admin.lastLogin ? admin.lastLogin.replace('T', ' ').substring(0, 19) : ''}</td>
              <td>
                <button onClick={() => handleEdit(admin)}>Edit</button>{' '}
                <button onClick={() => handleDelete(admin.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3>Add / Edit Admin</h3>
      <form onSubmit={handleSubmit}>
        <input type="hidden" name="id" value={form.id || ''} />
        <label>
          Username:
          <input type="text" name="username" value={form.username} onChange={handleChange} required />
        </label>
        <label>
          Password:
          <input type="password" name="password" value={form.password} onChange={handleChange} required />
        </label>
        <label>
          Email:
          <input type="email" name="email" value={form.email} onChange={handleChange} required />
        </label>
        <label>
          Role:
          <input type="text" name="role" value={form.role} onChange={handleChange} />
        </label>
        <button type="submit">Submit</button>
        <button type="button" onClick={resetForm}>Reset</button>
      </form>
    </div>
  );
}

export default Admins;