// components/admin/VolunteersManagement.jsx
'use client';
import { useState, useEffect } from 'react';
import { Plus, Trash2, Edit, Save, X, User, Key } from 'lucide-react';
import { supabase } from '../lib/supabase';

export default function VolunteersManagement() {
  const [volunteers, setVolunteers] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newVolunteer, setNewVolunteer] = useState({ name: '', password: '' });
  const [editData, setEditData] = useState({ name: '', password: '' });

  const fetchVolunteers = async () => {
    setIsLoading(true);
    const { data, error } = await supabase
      .from('volunteers')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (!error) setVolunteers(data || []);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchVolunteers();
  }, []);

  const addVolunteer = async () => {
    if (!newVolunteer.name.trim() || !newVolunteer.password.trim()) return;

    const { error } = await supabase
      .from('volunteers')
      .insert([{ 
        name: newVolunteer.name.trim(),
        password: newVolunteer.password.trim()
      }]);

    if (!error) {
      setNewVolunteer({ name: '', password: '' });
      fetchVolunteers();
    }
  };

  const updateVolunteer = async (id) => {
    const { error } = await supabase
      .from('volunteers')
      .update({ 
        name: editData.name.trim(),
        password: editData.password.trim()
      })
      .eq('id', id);

    if (!error) {
      setEditingId(null);
      fetchVolunteers();
    }
  };

  const deleteVolunteer = async (id) => {
    if (!confirm('Are you sure you want to delete this volunteer?')) return;

    const { error } = await supabase
      .from('volunteers')
      .delete()
      .eq('id', id);

    if (!error) {
      fetchVolunteers();
    }
  };

  const toggleVolunteerStatus = async (id, currentStatus) => {
    const { error } = await supabase
      .from('volunteers')
      .update({ is_active: !currentStatus })
      .eq('id', id);

    if (!error) {
      fetchVolunteers();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-semibold text-white">Manage Volunteers</h2>
      </div>

      {/* Add New Volunteer */}
      <div className="bg-gray-900 rounded-lg border border-gray-700 p-6 mb-6">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
          <Plus className="h-5 w-5 mr-2 text-green-400" />
          Add New Volunteer
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Volunteer Name
            </label>
            <input
              type="text"
              value={newVolunteer.name}
              onChange={(e) => setNewVolunteer(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400"
              placeholder="Enter volunteer name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Password
            </label>
            <input
              type="text"
              value={newVolunteer.password}
              onChange={(e) => setNewVolunteer(prev => ({ ...prev, password: e.target.value }))}
              className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400"
              placeholder="Set password"
            />
          </div>
          <div className="flex items-end">
            <button
              onClick={addVolunteer}
              disabled={!newVolunteer.name.trim() || !newVolunteer.password.trim()}
              className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 disabled:opacity-50 flex items-center space-x-2"
            >
              <Plus className="h-4 w-4" />
              <span>Add Volunteer</span>
            </button>
          </div>
        </div>
      </div>

      {/* Volunteers List */}
      {isLoading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
        </div>
      ) : (
        <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-700">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Volunteer
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Password
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Created Date
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-gray-900 divide-y divide-gray-700">
                {volunteers.map((volunteer) => (
                  <tr key={volunteer.id} className="hover:bg-gray-800">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === volunteer.id ? (
                        <input
                          type="text"
                          value={editData.name}
                          onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                          className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white"
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-gray-400" />
                          <span className="text-white">{volunteer.name}</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingId === volunteer.id ? (
                        <input
                          type="text"
                          value={editData.password}
                          onChange={(e) => setEditData(prev => ({ ...prev, password: e.target.value }))}
                          className="w-full px-2 py-1 bg-gray-700 border border-gray-600 rounded text-white"
                        />
                      ) : (
                        <div className="flex items-center space-x-2">
                          <Key className="h-4 w-4 text-gray-400" />
                          <span className="text-gray-400 font-mono">••••••••</span>
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${
                        volunteer.is_active 
                          ? 'bg-green-900 text-green-300 border-green-700'
                          : 'bg-red-900 text-red-300 border-red-700'
                      }`}>
                        {volunteer.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">
                      {new Date(volunteer.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      {editingId === volunteer.id ? (
                        <>
                          <button
                            onClick={() => updateVolunteer(volunteer.id)}
                            className="text-green-400 hover:text-green-300"
                          >
                            <Save className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setEditingId(null)}
                            className="text-gray-400 hover:text-gray-300"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            onClick={() => {
                              setEditingId(volunteer.id);
                              setEditData({ name: volunteer.name, password: volunteer.password });
                            }}
                            className="text-blue-400 hover:text-blue-300"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => toggleVolunteerStatus(volunteer.id, volunteer.is_active)}
                            className={volunteer.is_active ? "text-yellow-400 hover:text-yellow-300" : "text-green-400 hover:text-green-300"}
                          >
                            {volunteer.is_active ? 'Deactivate' : 'Activate'}
                          </button>
                          <button
                            onClick={() => deleteVolunteer(volunteer.id)}
                            className="text-red-400 hover:text-red-300"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}