import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Header() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem('user');
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    setUser(null);
    navigate('/login');
  };

  return (
    <header className="bg-white border-bottom shadow-sm">
      <div className="container py-2 d-flex justify-content-between align-items-center">
        <Link to="/" className="text-decoration-none fw-bold text-primary fs-4">🛒 MyShop</Link>
        <div className="d-flex gap-3 align-items-center">
          {user ? (
            <>
              <span className="text-muted">Hi, {user.name}</span>
              <button onClick={handleLogout} className="btn btn-sm btn-outline-danger">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-sm btn-outline-primary">Login</Link>
              <Link to="/register" className="btn btn-sm btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
