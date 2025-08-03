import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export default function Dashboard() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (!user) {
      navigate('ecommerce/login');
    } else {
      axios.get('http://localhost/ecommerce/get-orders.php', { withCredentials: true })
        .then(res => {
          if (res.data.success) {
            setOrders(res.data.orders);
          }
        })
        .catch(err => console.error("Error fetching orders", err));
    }
  }, [user, navigate]);

  return (
    <div className="container py-5">
      <h2 className="mb-4">Welcome, {user?.name} 👋</h2>

      {/* Cards skipped for brevity - keep as is */}

      <h4 className="mb-3">Recent Orders</h4>
      <div className="table-responsive">
        <table className="table table-bordered table-striped">
          <thead className="table-light">
            <tr>
              <th>Order ID</th>
              <th>Date</th>
              <th>Items</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map(order => (
                <tr key={order.id}>
                  <td>#{order.id}</td>
                  <td>{order.order_date}</td>
                  <td>{order.items_count}</td>
                  <td>₹{order.total_amount}</td>
                  <td>
                    <span className={`badge 
                      ${order.status === 'Delivered' ? 'bg-success' : 
                        order.status === 'Pending' ? 'bg-warning text-dark' : 
                        'bg-danger'}`}>
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center">No orders found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
