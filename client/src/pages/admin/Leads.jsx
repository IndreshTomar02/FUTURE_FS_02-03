import { useState, useEffect } from 'react';
import axios from 'axios';
import { FiSend } from 'react-icons/fi';
import AdminLayout from '../../components/AdminLayout';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const statusColors = {
  New: 'bg-blue-100 text-blue-700',
  Contacted: 'bg-amber-100 text-amber-700',
  Converted: 'bg-green-100 text-green-700',
};

const Leads = () => {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [noteInputs, setNoteInputs] = useState({});

  const fetchLeads = async () => {
    try {
      const res = await axios.get(`${API_URL}/leads`);
      setLeads(res.data);
    } catch (error) {
      console.error('Fetch leads error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchLeads(); }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.put(`${API_URL}/leads/${id}`, { status });
      fetchLeads();
    } catch (error) {
      alert('Error updating lead');
    }
  };

  const addNote = async (id) => {
    const note = noteInputs[id];
    if (!note?.trim()) return;
    try {
      await axios.put(`${API_URL}/leads/${id}`, { note });
      setNoteInputs({ ...noteInputs, [id]: '' });
      fetchLeads();
    } catch (error) {
      alert('Error adding note');
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-earth-800">Lead Management</h1>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="w-10 h-10 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-4">
            {leads.length === 0 ? (
              <div className="bg-white rounded-xl p-12 text-center text-earth-400 shadow-sm">
                <p className="text-3xl mb-2">👥</p>
                <p>No leads yet.</p>
              </div>
            ) : (
              leads.map((lead) => (
                <div key={lead._id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                    <div>
                      <h3 className="font-bold text-earth-800">{lead.name}</h3>
                      <p className="text-sm text-earth-400">{lead.email}</p>
                    </div>
                    <select
                      value={lead.status}
                      onChange={(e) => updateStatus(lead._id, e.target.value)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-full border-0 cursor-pointer w-fit ${statusColors[lead.status]}`}
                    >
                      <option value="New">New</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Converted">Converted</option>
                    </select>
                  </div>

                  {lead.message && (
                    <p className="text-sm text-earth-500 bg-gray-50 rounded-lg p-3 mb-3">
                      "{lead.message}"
                    </p>
                  )}

                  {/* Notes */}
                  {lead.notes && lead.notes.length > 0 && (
                    <div className="mb-3 space-y-1">
                      {lead.notes.map((note, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm">
                          <span className="text-primary-500 mt-0.5">•</span>
                          <div>
                            <span className="text-earth-600">{note.text}</span>
                            <span className="text-earth-300 text-xs ml-2">
                              {new Date(note.addedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Add note */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add a note..."
                      value={noteInputs[lead._id] || ''}
                      onChange={(e) => setNoteInputs({ ...noteInputs, [lead._id]: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && addNote(lead._id)}
                      className="input-field text-sm flex-1"
                    />
                    <button
                      onClick={() => addNote(lead._id)}
                      className="p-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                    >
                      <FiSend size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default Leads;
