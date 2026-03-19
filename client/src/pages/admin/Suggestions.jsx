import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiMapPin } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const Suggestions = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchSuggestions = async () => {
    try {
      const res = await axios.get(`${API_URL}/suggestions`);
      setSuggestions(res.data);
    } catch (error) {
      console.error('Fetch suggestions error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchSuggestions(); }, []);

  const togglePin = async (id, pinned) => {
    try {
      await axios.put(`${API_URL}/suggestions/${id}`, { pinned: !pinned });
      fetchSuggestions();
    } catch (error) {
      alert('Error updating suggestion');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-earth-800">Suggestions</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : suggestions.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center text-earth-400 shadow-sm">
            <p className="text-3xl mb-2">💬</p>
            <p>No suggestions yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((s) => (
              <div
                key={s._id}
                className={`bg-white rounded-xl p-5 shadow-sm border transition-all ${
                  s.pinned ? 'border-primary-300 ring-1 ring-primary-100' : 'border-gray-100'
                }`}
              >
                <div className="flex justify-between items-start gap-3">
                  <p className="text-earth-700 text-sm leading-relaxed flex-1">"{s.text}"</p>
                  <button
                    onClick={() => togglePin(s._id, s.pinned)}
                    className={`p-2 rounded-lg transition-colors flex-shrink-0 ${
                      s.pinned
                        ? 'bg-primary-100 text-primary-600 hover:bg-primary-200'
                        : 'text-earth-300 hover:text-primary-500 hover:bg-gray-50'
                    }`}
                    title={s.pinned ? 'Unpin' : 'Pin'}
                  >
                    <FiMapPin size={16} />
                  </button>
                </div>
                <p className="text-xs text-earth-300 mt-3">
                  {new Date(s.createdAt).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Suggestions;
