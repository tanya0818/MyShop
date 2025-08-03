import React, { useState } from 'react';
import axios from 'axios';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost/ecommerce/login.php', form);
      setMessage(res.data.message);
      setSuccess(res.data.success);

      if (res.data.success) {
        // Save user info locally (optional)
        localStorage.setItem('user', JSON.stringify(res.data.user));
        // Redirect to dashboard
        navigate('/dashboard');
      }
    } catch (err) {
      setMessage("Login failed. Try again.");
      setSuccess(false);
    }
  };

  return (
    <div className="d-flex justify-content-center align-items-center bg-light" style={{ minHeight: '100vh' }}>
      <div className="card shadow-sm p-4" style={{ width: '100%', maxWidth: '400px' }}>
        <h3 className="text-center text-primary mb-4">Login to Your Account</h3>

        {message && (
          <div className={`alert ${success ? 'alert-success' : 'alert-danger'}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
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

          <button type="submit" className="btn btn-primary w-100 rounded-pill">Login</button>
        </form>

        <div className="text-center mt-3">
          Don't have an account? <a href="/register">Register</a>
        </div>
      </div>
    </div>
  );
}
