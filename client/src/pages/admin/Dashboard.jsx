import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, PointElement,
  LineElement, BarElement, Title, Tooltip, Legend, Filler,
} from 'chart.js';
import { FiShoppingBag, FiUsers, FiDollarSign, FiPackage, FiAlertTriangle } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';

ChartJS.register(
  CategoryScale, LinearScale, PointElement, LineElement,
  BarElement, Title, Tooltip, Legend, Filler,
);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Dashboard = () => {
  const [summary, setSummary] = useState({});
  const [trends, setTrends] = useState({ labels: [], revenue: [], orders: [] });
  const [topProducts, setTopProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [sumRes, trendRes, topRes, lowRes] = await Promise.all([
          axios.get(`${API_URL}/analytics/summary`),
          axios.get(`${API_URL}/analytics/trends`),
          axios.get(`${API_URL}/analytics/top-products`),
          axios.get(`${API_URL}/analytics/low-stock`),
        ]);
        setSummary(sumRes.data);
        setTrends(trendRes.data);
        setTopProducts(topRes.data);
        setLowStock(lowRes.data);
      } catch (error) {
        console.error('Dashboard fetch error:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statsCards = [
    { label: 'Total Orders', value: summary.totalOrders || 0, icon: FiShoppingBag, color: 'bg-blue-500' },
    { label: 'Total Leads', value: summary.totalLeads || 0, icon: FiUsers, color: 'bg-purple-500' },
    { label: 'Revenue', value: `₹${(summary.totalRevenue || 0).toLocaleString()}`, icon: FiDollarSign, color: 'bg-green-500' },
    { label: 'Products', value: summary.totalProducts || 0, icon: FiPackage, color: 'bg-orange-500' },
  ];

  const lineChartData = {
    labels: trends.labels,
    datasets: [{
      label: 'Revenue (₹)',
      data: trends.revenue,
      borderColor: '#22c55e',
      backgroundColor: 'rgba(34, 197, 94, 0.1)',
      fill: true,
      tension: 0.4,
      pointRadius: 4,
      pointBackgroundColor: '#22c55e',
    }],
  };

  const barChartData = {
    labels: topProducts.map(p => p._id),
    datasets: [{
      label: 'Quantity Sold',
      data: topProducts.map(p => p.totalQuantity),
      backgroundColor: 'rgba(34, 197, 94, 0.7)',
      borderRadius: 8,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { beginAtZero: true, grid: { color: 'rgba(0,0,0,0.05)' } },
      x: { grid: { display: false } },
    },
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-earth-800">Dashboard Overview</h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {statsCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-earth-400">{card.label}</p>
                    <p className="text-2xl font-bold text-earth-800 mt-1">{card.value}</p>
                  </div>
                  <div className={`${card.color} w-12 h-12 rounded-xl flex items-center justify-center text-white`}>
                    <Icon size={22} />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-earth-800 mb-4">Revenue Trend</h3>
            <div style={{ height: '280px' }}>
              <Line data={lineChartData} options={chartOptions} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-earth-800 mb-4">Top Products</h3>
            <div style={{ height: '280px' }}>
              <Bar data={barChartData} options={chartOptions} />
            </div>
          </div>
        </div>

        {/* Low Stock Alert */}
        {lowStock.length > 0 && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-5">
            <div className="flex items-center gap-2 mb-3">
              <FiAlertTriangle className="text-amber-500" size={20} />
              <h3 className="font-bold text-amber-800">Low Stock Alert</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {lowStock.map((item) => (
                <div key={item._id} className="bg-white rounded-lg p-3 flex justify-between items-center">
                  <div>
                    <p className="font-semibold text-earth-800 text-sm">{item.name}</p>
                    <p className="text-xs text-earth-400">{item.category}</p>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    item.stock === 0 ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                  }`}>
                    {item.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Dashboard;
