import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { db } from '../services/db';
import { exportToExcel } from '../services/excel';
import { AshaWorker, SurveyEntry, SurveyType, PregnancySurveyData, VaccinationSurveyData } from '../types';
import { Download, Users, Plus, UserCheck, LogOut, Search } from 'lucide-react';
import toast from 'react-hot-toast';

export const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'surveys' | 'users'>('surveys');
  const [users, setUsers] = useState<AshaWorker[]>([]);
  const [surveys, setSurveys] = useState<SurveyEntry[]>([]);
  const [searchQuery, setSearchQuery] = useState('');

  // New user form state
  const [newUser, setNewUser] = useState({ id: '', name: '', area: '' });
  const [isAddingUser, setIsAddingUser] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
        const currentUser = db.getCurrentUser();
        if (!currentUser || currentUser.id !== 'admin') {
            navigate('/login');
            return;
        }
        loadData();
    };
    checkAuth();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadData = async () => {
    const [u, s] = await Promise.all([db.getAllAshas(), db.getAllSurveys()]);
    setUsers(u);
    setSurveys(s);
  };

  const handleExport = () => {
    if (surveys.length === 0) {
      toast.error("No data to export");
      return;
    }
    exportToExcel(surveys, users);
    toast.success("Excel downloaded!");
  };

  const handleLogout = () => {
    db.logout();
    navigate('/login');
  };

  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.id || !newUser.name || !newUser.area) return;
    try {
        await db.createAsha(newUser.id, newUser.name, newUser.area);
        toast.success("ASHA Worker Added");
        setNewUser({ id: '', name: '', area: '' });
        setIsAddingUser(false);
        loadData();
    } catch(e) {
        toast.error("Error: ID may already exist");
    }
  };

  // Filter surveys based on search query
  const filteredSurveys = surveys.filter(survey => {
    const asha = users.find(u => u.id === survey.ashaId);
    const query = searchQuery.toLowerCase();
    return (
      (survey.type === SurveyType.PREGNANCY && (survey.data as PregnancySurveyData).motherName.toLowerCase().includes(query)) ||
      (survey.type === SurveyType.VACCINATION && (survey.data as VaccinationSurveyData).childName.toLowerCase().includes(query)) ||
      survey.type.toLowerCase().includes(query) ||
      asha?.name.toLowerCase().includes(query) ||
      survey.ashaId.toLowerCase().includes(query)
    );
  });

  // Stats calculations
  const totalRecords = surveys.length;
  const pregnancyCount = surveys.filter(s => s.type === SurveyType.PREGNANCY).length;
  const vaccinationCount = surveys.filter(s => s.type === SurveyType.VACCINATION).length;
  const activeAshas = users.filter(u => u.id !== 'admin').length;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-slate-50 relative shadow-2xl shadow-slate-200 overflow-hidden">
      {/* Header Section */}
      <div className="bg-white rounded-xl shadow-sm mx-4 mt-4">
        <div className="bg-green-600 text-white p-4 rounded-t-xl flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">Admin Panel</h1>
            <p className="text-sm text-green-100">Admin User</p>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 hover:bg-green-700 rounded-lg transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 gap-4 mx-4 mt-4">
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <div className="text-2xl font-bold text-slate-800">{totalRecords}</div>
          <div className="text-sm text-slate-600">Total Records</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <div className="text-2xl font-bold text-pink-600">{pregnancyCount}</div>
          <div className="text-sm text-slate-600">Pregnancy</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <div className="text-2xl font-bold text-blue-600">{vaccinationCount}</div>
          <div className="text-sm text-slate-600">Vaccination</div>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm text-center">
          <div className="text-2xl font-bold text-green-600">{activeAshas}</div>
          <div className="text-sm text-slate-600">Active ASHAs</div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="flex bg-white rounded-xl p-1 shadow-sm mx-4 mt-6">
        <button
          onClick={() => setActiveTab('surveys')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'surveys' ? 'bg-white text-teal-800 shadow-sm' : 'text-slate-500'}`}
        >
          Survey Records
        </button>
        <button
          onClick={() => setActiveTab('users')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${activeTab === 'users' ? 'bg-white text-teal-800 shadow-sm' : 'text-slate-500'}`}
        >
          Manage ASHAs
        </button>
      </div>

      {/* Search + Download Row */}
      <div className="flex gap-2 mx-4 mt-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search name, type, or ASHA..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />
        </div>
        <button
          onClick={handleExport}
          className="bg-green-600 hover:bg-green-700 text-white p-2 rounded-lg flex items-center justify-center"
        >
          <Download className="w-5 h-5" />
        </button>
      </div>

      {/* Table Section */}
      <div className="mx-4 mt-4 bg-white rounded-xl shadow-sm overflow-hidden">
        {activeTab === 'surveys' && (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-bold text-slate-700">Beneficiary</th>
                  <th className="px-4 py-2 text-left text-sm font-bold text-slate-700">Type</th>
                  <th className="px-4 py-2 text-left text-sm font-bold text-slate-700">Details</th>
                  <th className="px-4 py-2 text-left text-sm font-bold text-slate-700">ASHA</th>
                </tr>
              </thead>
              <tbody>
                {filteredSurveys.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-4 py-8 text-center text-slate-400">
                      No records found matching your search.
                    </td>
                  </tr>
                ) : (
                  filteredSurveys.map((survey) => {
                    const asha = users.find(u => u.id === survey.ashaId);
                    let beneficiary = "Unknown";
                    let details = "";

                    if (survey.type === SurveyType.PREGNANCY) {
                      const data = survey.data as PregnancySurveyData;
                      beneficiary = data.motherName;
                      details = `Age: ${data.motherAge}, BP: ${data.bloodPressure}, Weight: ${data.weight}kg`;
                    } else if (survey.type === SurveyType.VACCINATION) {
                      const data = survey.data as VaccinationSurveyData;
                      beneficiary = data.childName;
                      details = `Age: ${data.childAge}m, Vaccine: ${data.vaccineName}, Due: ${data.nextDueDate}`;
                    }

                    return (
                      <tr key={survey.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-sm text-slate-800">{beneficiary}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{survey.type.toUpperCase()}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{details}</td>
                        <td className="px-4 py-3 text-sm text-slate-600">{asha?.name} ({survey.ashaId})</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="p-4 space-y-4">
            {!isAddingUser ? (
              <button
                onClick={() => setIsAddingUser(true)}
                className="w-full py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 shadow-md"
              >
                <Plus className="w-5 h-5" />
                Add New ASHA
              </button>
            ) : (
              <form onSubmit={handleAddUser} className="bg-slate-50 p-4 rounded-xl border border-teal-200 shadow-md">
                <h3 className="font-bold text-teal-800 mb-3">Register New Worker</h3>
                <div className="space-y-3">
                  <input
                    className="w-full p-2 border rounded-lg"
                    placeholder="ID (e.g. 105)"
                    value={newUser.id}
                    onChange={e => setNewUser({...newUser, id: e.target.value})}
                  />
                  <input
                    className="w-full p-2 border rounded-lg"
                    placeholder="Full Name"
                    value={newUser.name}
                    onChange={e => setNewUser({...newUser, name: e.target.value})}
                  />
                  <input
                    className="w-full p-2 border rounded-lg"
                    placeholder="Area / Village"
                    value={newUser.area}
                    onChange={e => setNewUser({...newUser, area: e.target.value})}
                  />
                  <div className="flex gap-2 pt-2">
                    <button type="button" onClick={() => setIsAddingUser(false)} className="flex-1 py-2 bg-slate-200 text-slate-700 rounded-lg font-bold">Cancel</button>
                    <button type="submit" className="flex-1 py-2 bg-teal-600 text-white rounded-lg font-bold">Save</button>
                  </div>
                </div>
              </form>
            )}

            <div className="space-y-2">
              {users.filter(u => u.id !== 'admin').map(user => (
                <div key={user.id} className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="bg-teal-100 p-2 rounded-full">
                      <UserCheck className="w-5 h-5 text-teal-700" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800">{user.name}</h4>
                      <p className="text-xs text-slate-500">{user.area}</p>
                    </div>
                  </div>
                  <span className="font-mono text-lg font-bold text-slate-300">#{user.id}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
