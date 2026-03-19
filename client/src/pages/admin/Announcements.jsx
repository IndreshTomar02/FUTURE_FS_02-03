import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiPlus, FiSave, FiX } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Announcements = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', price: '', category: '', description: '', image: '' });

  const fetchComingSoon = async () => {
    try {
      const res = await axios.get(`${API_URL}/products/all`);
      setProducts(res.data.filter(p => p.comingSoon));
    } catch (error) {
      console.error('Fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchComingSoon(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/products`, {
        ...form,
        price: Number(form.price),
        stock: 0,
        comingSoon: true,
      });
      setForm({ name: '', price: '', category: '', description: '', image: '' });
      setShowForm(false);
      fetchComingSoon();
    } catch (error) {
      alert(error.response?.data?.message || 'Error creating announcement');
    }
  };

  const makeActive = async (id) => {
    try {
      await axios.put(`${API_URL}/products/${id}`, { comingSoon: false });
      fetchComingSoon();
    } catch (error) {
      alert('Error updating product');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-earth-800">Product Announcements</h1>
          <button
            onClick={() => setShowForm(!showForm)}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <FiPlus size={18} /> New Announcement
          </button>
        </div>

        {showForm && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-earth-800">Coming Soon Product</h3>
              <button onClick={() => setShowForm(false)} className="text-earth-400 hover:text-earth-600">
                <FiX size={18} />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <input required className="input-field" placeholder="Product name *" value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <input required type="number" className="input-field" placeholder="Price (₹) *" value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })} />
              <input required className="input-field" placeholder="Category *" value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })} />
              <div className="sm:col-span-2">
                <input className="input-field" placeholder="Image URL" value={form.image}
                  onChange={(e) => setForm({ ...form, image: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <textarea rows="2" className="input-field resize-none" placeholder="Description" value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="btn-primary flex items-center gap-2">
                  <FiSave size={16} /> Create Announcement
                </button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : products.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center text-earth-400 shadow-sm">
            <p className="text-3xl mb-2">📢</p>
            <p>No announcements yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product) => (
              <div key={product._id} className="bg-white rounded-xl shadow-sm border border-blue-100 overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-blue-50 to-primary-50 flex items-center justify-center">
                  {product.image ? (
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-5xl">🌱</span>
                  )}
                </div>
                <div className="p-4">
                  <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">
                    Coming Soon
                  </span>
                  <h3 className="font-bold text-earth-800 mt-2">{product.name}</h3>
                  <p className="text-sm text-earth-400 mt-1">{product.category} • ₹{product.price}</p>
                  <button
                    onClick={() => makeActive(product._id)}
                    className="mt-3 text-sm text-primary-600 hover:text-primary-700 font-semibold"
                  >
                    Mark as Active →
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Announcements;
