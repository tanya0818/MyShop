import React from "react";

const FooterSection = () => {
  return (
    <div className="mt-5 border-top pt-5 bg-white">
      {/* 🛍 Top Feature Bar */}
      <div className="container mb-5">
        <div className="row text-center g-4">
          <div className="col-md">
            <i className="bi bi-truck fs-2 mb-2"></i>
            <h6 className="fw-bold">Free Shipping</h6>
            <p className="text-muted small">For all Orders Over $100</p>
          </div>
          <div className="col-md">
            <i className="bi bi-arrow-counterclockwise fs-2 mb-2"></i>
            <h6 className="fw-bold">30 Days Returns</h6>
            <p className="text-muted small">For an Exchange Product</p>
          </div>
          <div className="col-md">
            <i className="bi bi-wallet2 fs-2 mb-2"></i>
            <h6 className="fw-bold">Secured Payment</h6>
            <p className="text-muted small">Payment Cards Accepted</p>
          </div>
          <div className="col-md">
            <i className="bi bi-gift fs-2 mb-2"></i>
            <h6 className="fw-bold">Special Gifts</h6>
            <p className="text-muted small">Our First Product Order</p>
          </div>
          <div className="col-md">
            <i className="bi bi-headset fs-2 mb-2"></i>
            <h6 className="fw-bold">Support 24/7</h6>
            <p className="text-muted small">Contact us Anytime</p>
          </div>
        </div>
      </div>

      {/* 🧾 Footer Section */}
      <div className="container border-top pt-4 pb-5">
        <div className="row gy-4">
          <div className="col-md-3">
            <h6 className="fw-bold">Contact us</h6>
            <p className="text-muted small mb-1">My Shop- Big mega store</p>
          </div>

          <div className="col-md-2">
            <h6 className="fw-bold">Products</h6>
            <ul className="list-unstyled text-muted small">
              <li><a href="#">Prices drop</a></li>
              <li><a href="#">New products</a></li>
              <li><a href="#">Best sales</a></li>
              <li><a href="#">Contact us</a></li>
            </ul>
          </div>

          <div className="col-md-3">
            <h6 className="fw-bold">Our company</h6>
            <ul className="list-unstyled text-muted small">
              <li><a href="#">Delivery</a></li>
              <li><a href="#">Legal Notice</a></li>
              <li><a href="#">Terms and conditions of use</a></li>
              <li><a href="#">About us</a></li>
            </ul>
          </div>

          <div className="col-md-4">
            <h6 className="fw-bold">Subscribe to newsletter</h6>
            <p className="text-muted small">
              Subscribe to our latest newsletter to get news about special discounts.
            </p>
            <form className="d-flex">
              <input
                type="email"
                placeholder="Your Email Address"
                className="form-control me-2"
              />
              <button type="submit" className="btn btn-dark">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FooterSection;
