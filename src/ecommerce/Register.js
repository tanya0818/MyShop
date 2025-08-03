import React, { useState } from 'react';
import axios from 'axios';
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', mobile: '', password: '' });
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost/ecommerce/register.php', form);
      setMessage(res.data.message);
      setSuccess(res.data.success);
      if (res.data.success) setForm({ name: '', email: '', mobile: '', password: '' });
    } catch (err) {
      setMessage('Something went wrong.');
      setSuccess(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{ minHeight: '100vh' }}>
      <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '450px' }}>
        <h3 className="text-center text-primary mb-4">Create Your Account</h3>

        {message && (
          <div className={`alert ${success ? 'alert-success' : 'alert-danger'}`} role="alert">
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group mb-3 position-relative">
            <FaUser className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Full Name"
              className="form-control ps-5 rounded-pill"
              required
            />
          </div>

          <div className="form-group mb-3 position-relative">
            <FaEnvelope className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Email Address"
              className="form-control ps-5 rounded-pill"
              required
            />
          </div>

          <div className="form-group mb-3 position-relative">
            <FaPhone className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input
              name="mobile"
              type="tel"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="form-control ps-5 rounded-pill"
            />
          </div>

          <div className="form-group mb-4 position-relative">
            <FaLock className="position-absolute top-50 start-0 translate-middle-y ms-3 text-muted" />
            <input
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Password"
              className="form-control ps-5 rounded-pill"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary w-100 rounded-pill">Register</button>
        </form>

        <div className="text-center mt-3">
          Already have an account? <a href="/login">Login</a>
        </div>
      </div>
    </div>
  );
}
