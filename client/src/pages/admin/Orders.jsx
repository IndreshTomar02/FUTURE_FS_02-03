import { useState, useEffect } from 'react';
import axios from 'axios';
import AdminLayout from '../../components/AdminLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusColors = {
  Pending: 'bg-amber-100 text-amber-700',
  Shipped: 'bg-blue-100 text-blue-700',
  Delivered: 'bg-green-100 text-green-700',
};

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API_URL}/orders`);
      setOrders(res.data);
    } catch (error) {
      console.error('Fetch orders error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_URL}/orders/${id}`, { status });
      fetchOrders();
    } catch (error) {
      alert('Error updating order');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-earth-800">Orders</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Order ID</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Customer</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Products</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Total</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Status</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {orders.map((order) => (
                    <tr key={order._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-mono text-earth-500">
                        #{order._id.slice(-6)}
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-earth-800">{order.customerName}</p>
                        <p className="text-xs text-earth-400">{order.customerEmail || '—'}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-earth-500">
                        {order.products.map(p => `${p.name} ×${p.quantity}`).join(', ')}
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-earth-800">₹{order.total}</td>
                      <td className="px-6 py-4">
                        <select
                          value={order.status}
                          onChange={(e) => updateStatus(order._id, e.target.value)}
                          className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[order.status]}`}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-sm text-earth-400">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {orders.length === 0 && (
              <div className="text-center py-12 text-earth-400">
                <p className="text-3xl mb-2">📋</p>
                <p>No orders yet.</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Orders;
