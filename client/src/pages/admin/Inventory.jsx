import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import axios from 'axios';
import { FiPlus, FiEdit2, FiTrash2, FiX, FiSave, FiAlertTriangle } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const emptyProduct = {
  name: '', price: '', stock: '', category: '', image: '', badge: '', description: '', comingSoon: false,
};

const Inventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyProduct);

  const fetchProducts = async () => {
    try {
      const res = await axios.get(`${API_URL}/products/all`);
      setProducts(res.data);
    } catch (error) {
      console.error('Fetch products error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (editing) {
        await axios.put(`${API_URL}/products/${editing}`, data);
      } else {
        await axios.post(`${API_URL}/products`, data);
      }
      setShowForm(false);
      setEditing(null);
      setForm(emptyProduct);
      fetchProducts();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving product');
    }
  };

  const handleEdit = (product) => {
    setForm({
      name: product.name, price: product.price, stock: product.stock,
      category: product.category, image: product.image || '',
      badge: product.badge || '', description: product.description || '',
      comingSoon: product.comingSoon || false,
    });
    setEditing(product._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await axios.delete(`${API_URL}/products/${id}`);
      fetchProducts();
    } catch (error) {
      alert('Error deleting product');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-earth-800">Inventory</h1>
          <button
            onClick={() => { setForm(emptyProduct); setEditing(null); setShowForm(true); }}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <FiPlus size={18} /> Add Product
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-earth-800">
                  {editing ? 'Edit Product' : 'Add Product'}
                </h2>
                <button onClick={() => setShowForm(false)} className="p-1 text-earth-400 hover:text-earth-600">
                  <FiX size={20} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Name *</label>
                    <input required className="input-field" value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Price (₹) *</label>
                    <input required type="number" min="0" className="input-field" value={form.price}
                      onChange={(e) => setForm({ ...form, price: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Stock *</label>
                    <input required type="number" min="0" className="input-field" value={form.stock}
                      onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Category *</label>
                    <input required className="input-field" value={form.category}
                      onChange={(e) => setForm({ ...form, category: e.target.value })} />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Badge</label>
                    <input className="input-field" placeholder="e.g. Cold Pressed" value={form.badge}
                      onChange={(e) => setForm({ ...form, badge: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Image URL</label>
                    <input className="input-field" placeholder="https://..." value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })} />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm font-semibold text-earth-700 mb-1">Description</label>
                    <textarea rows="3" className="input-field resize-none" value={form.description}
                      onChange={(e) => setForm({ ...form, description: e.target.value })} />
                  </div>
                  <div className="col-span-2 flex items-center gap-2">
                    <input type="checkbox" id="comingSoon" checked={form.comingSoon}
                      onChange={(e) => setForm({ ...form, comingSoon: e.target.checked })}
                      className="w-4 h-4 text-primary-600" />
                    <label htmlFor="comingSoon" className="text-sm text-earth-700">Coming Soon (hide from store)</label>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <button type="submit" className="btn-primary flex-1 flex items-center justify-center gap-2">
                    <FiSave size={16} /> {editing ? 'Update' : 'Create'}
                  </button>
                  <button type="button" onClick={() => setShowForm(false)} className="btn-secondary flex-1">
                    Cancel
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}

        {/* Products Table */}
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
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Product</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Price</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Stock</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Status</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-earth-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-primary-50 rounded-lg flex items-center justify-center flex-shrink-0">
                            {product.image ? (
                              <img src={product.image} alt="" className="w-full h-full object-cover rounded-lg" />
                            ) : (
                              <span className="text-lg">🌿</span>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-earth-800 text-sm">{product.name}</p>
                            {product.badge && (
                              <span className="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded-full">
                                {product.badge}
                              </span>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-earth-500">{product.category}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-earth-800">₹{product.price}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`text-sm font-semibold ${
                            product.stock === 0 ? 'text-red-500' : product.stock < 10 ? 'text-amber-500' : 'text-primary-600'
                          }`}>
                            {product.stock}
                          </span>
                          {product.stock < 10 && (
                            <FiAlertTriangle className="text-amber-400" size={14} />
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                          product.comingSoon ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                        }`}>
                          {product.comingSoon ? 'Coming Soon' : 'Active'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-earth-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          >
                            <FiEdit2 size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id)}
                            className="p-2 text-earth-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {products.length === 0 && (
              <div className="text-center py-12 text-earth-400">
                <p className="text-3xl mb-2">📦</p>
                <p>No products yet. Add your first product!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Inventory;
