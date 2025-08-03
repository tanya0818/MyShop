import React, { useEffect } from 'react';
import { FaHeart, FaShoppingCart, FaSearch, FaRocket, FaBars } from 'react-icons/fa';
import logo from './mylogo.png';
import { Link } from 'react-router-dom';

export default function Header() {
  useEffect(() => {
    // Enable dropdowns on hover for desktop
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach((dropdown) => {
      dropdown.addEventListener('mouseenter', () => {
        const toggle = dropdown.querySelector('[data-bs-toggle="dropdown"]');
        if (toggle) new window.bootstrap.Dropdown(toggle).show();
      });
      dropdown.addEventListener('mouseleave', () => {
        const toggle = dropdown.querySelector('[data-bs-toggle="dropdown"]');
        if (toggle) new window.bootstrap.Dropdown(toggle).hide();
      });
    });
  }, []);

  return (
    <div className="border-bottom bg-white text-dark">
      {/* Top Notice Bar */}
      <div className="top-strip d-none d-lg-block py-2 border-top border-bottom bg-light text-dark">
        <div className="container d-flex justify-content-between align-items-center small">
          <div>Get up to 50% off new season styles, limited time only</div>
          <div>
            <Link to="/help center" className="text-decoration-none text-dark me-3">Help Center</Link>
            <a href="#" className="text-decoration-none text-dark">Order Tracking</a>
          </div>
        </div>
      </div>

      {/* Header Logo, Search, Icons */}
      <div className="container py-2">
        <div className="d-flex align-items-center justify-content-between">
          <div><img src={logo} width="160" alt="logo" /></div>
          <div className="flex-grow-1 px-3">
            <div className="input-group">
              <input type="text" className="form-control" placeholder="Search products..." />
              <button className="btn btn-outline-secondary"><FaSearch /></button>
            </div>
          </div>
          <div className="d-flex align-items-center gap-3">
            <Link to="/login" className="btn btn-primary btn-sm">Login</Link>
            <span>|</span>
            <Link to="/register" className="btn btn-primary btn-sm">Register</Link>

            <a href="#"><FaHeart className="fs-5 text-dark" /></a>
            <a href="#"><FaShoppingCart className="fs-5 text-dark" /></a>
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar navbar-expand-lg bg-white border-top">
        <div className="container-fluid d-flex align-items-center gap-3 py-2">
          {/* Shop By Categories Offcanvas Trigger */}
          <button
            className="btn btn-outline-secondary d-flex align-items-center gap-2"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#categorySidebar"
            aria-controls="categorySidebar"
          >
            <FaBars />
            <strong>SHOP BY CATEGORIES</strong>
          </button>

          {/* Desktop Navigation (Hover Dropdowns) */}
          <div className="d-none d-lg-flex gap-4 align-items-center">
            <Link to="/" className="text-decoration-none text-dark">Home</Link>

            {[
  {
    label: 'Fashion',
    items: [
      { name: 'Men', path: '/fashion/men' },
      { name: 'Women', path: '/fashion/women' },
      { name: 'Kids', path: '/fashion/kids' }
    ]
  },
  {
    label: 'Electronics',
    items: [
      { name: 'Mobiles', path: '/electronics/mobiles' },
      { name: 'Laptops', path: '/electronics/laptops' },
      { name: 'Smart Watch', path: '/electronics/smart-watch' }
    ]
  },
  {
    label: 'Bags',
    items: [
      { name: 'Men Bag', path: '/bags/men' },
      { name: 'Women Bag', path: '/bags/women' }
    ]
  },
  {
    label: 'Footwear',
    items: [
      { name: 'Men Footwear', path: '/footwear/men' },
      { name: 'Women Footwear', path: '/footwear/women' }
    ]
  }
].map((cat, i) => (
  <div key={i} className="nav-item dropdown">
    <a href="#" className="nav-link dropdown-toggle text-dark" data-bs-toggle="dropdown">
      {cat.label}
    </a>
    <ul className="dropdown-menu">
      {cat.items.map((item, j) => (
        <li key={j}>
          <Link className="dropdown-item" to={item.path}>{item.name}</Link>
        </li>
      ))}
    </ul>
  </div>
))}


            <Link to="/groceries" className="nav-link text-dark">Groceries</Link>
            <a href="#" className="nav-link text-dark">Beauty</a>
            <a href="#" className="nav-link text-dark">Wellness</a>
            <a href="#" className="nav-link text-dark">Jewellery <FaRocket className="ms-1 text-muted" /></a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="btn btn-outline-dark d-lg-none"
            type="button"
            data-bs-toggle="offcanvas"
            data-bs-target="#offcanvasMenu"
            aria-controls="offcanvasMenu"
          >
            <FaBars />
          </button>

          {/* Optional Right Text */}
          <span className="d-none d-lg-block ms-auto text-muted small">Free International Delivery</span>
        </div>
      </nav>

      {/* Mobile Offcanvas Menu */}
      <div className="offcanvas offcanvas-start" id="offcanvasMenu" tabIndex="-1" aria-labelledby="offcanvasMenuLabel">
        <div className="offcanvas-header">
          <h5 id="offcanvasMenuLabel">Browse Categories</h5>
          <button type="button" className="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <ul className="list-unstyled">
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Home</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Fashion</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Electronics</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Bags</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Footwear</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Jewellery</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Groceries</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Beauty</a></li>
            <li><a href="#" className="text-decoration-none text-dark d-block py-2">Wellness</a></li>
          </ul>
        </div>
      </div>

      {/* Shop By Categories Offcanvas */}
      <div
        className="offcanvas offcanvas-start"
        tabIndex="-1"
        id="categorySidebar"
        aria-labelledby="categorySidebarLabel"
      >
        <div className="offcanvas-header border-bottom">
          <img src={logo} width="140" alt="logo" />
          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          ></button>
        </div>
        <div className="offcanvas-body">
          <h5 className="mb-3">Shop By Categories</h5>
          <ul className="list-unstyled">
            <li><a href="#" className="text-decoration-none d-block py-2">Fashion</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Electronics</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Bags</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Footwear</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Jewellery</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Groceries</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Beauty</a></li>
            <li><a href="#" className="text-decoration-none d-block py-2">Wellness</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}
