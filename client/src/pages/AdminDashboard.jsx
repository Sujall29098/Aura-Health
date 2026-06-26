import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  AreaChart, Area, 
  XAxis, YAxis, 
  CartesianGrid, Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  IoPeopleOutline, 
  IoSparklesOutline, 
  IoDocumentTextOutline, 
  IoBarChartOutline,
  IoTrashOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const AdminDashboard = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [activityTrend, setActivityTrend] = useState([]);
  const [toast, setToast] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      
      // Fetch admin stats & trends
      const analRes = await axios.get(`${API_URL}/admin/analytics`);
      if (analRes.data.success) {
        setStats(analRes.data.data.stats);
        setActivityTrend(analRes.data.data.activityTrend);
      }

      // Fetch users list
      const usersRes = await axios.get(`${API_URL}/admin/users`);
      if (usersRes.data.success) {
        setUsers(usersRes.data.data);
      }
    } catch (err) {
      console.error('Error fetching admin data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteUser = async (id, name) => {
    if (name.includes('admin') || id === stats?.adminId) {
      setToast({ type: 'error', message: 'Cannot delete admin account.' });
      return;
    }

    if (!window.confirm(`Are you sure you want to delete ${name} and all their health data permanently?`)) return;

    try {
      const res = await axios.delete(`${API_URL}/admin/users/${id}`);
      if (res.data.success) {
        setToast({ type: 'success', message: `Deleted ${name} successfully.` });
        fetchAdminData(); // refresh
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete user account.' });
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Admin Quick Metrics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Platform Users"
          value={stats?.users || '0'}
          unit="active"
          icon={IoPeopleOutline}
          trend="Total registered users"
          trendType="neutral"
          color="primary"
        />
        <StatCard
          title="AI Symptom Scans"
          value={stats?.aiRequests || '0'}
          unit="scans"
          icon={IoSparklesOutline}
          trend="Total LLM scans run"
          trendType="neutral"
          color="accent"
        />
        <StatCard
          title="Wellness Logs"
          value={stats?.logs || '0'}
          unit="entries"
          icon={IoBarChartOutline}
          trend="Tracked habits records"
          trendType="neutral"
          color="secondary"
        />
        <StatCard
          title="Reports Generated"
          value={stats?.reports || '0'}
          unit="summaries"
          icon={IoDocumentTextOutline}
          trend="Generated health summaries"
          trendType="neutral"
          color="success"
        />
      </div>

      {/* Activity Trend Chart */}
      <GlassCard className="space-y-6">
        <div>
          <h3 className="text-lg font-bold font-display">System Activity Trend</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Wellness Logs vs AI Symptom scans logged daily</p>
        </div>

        <div className="h-[280px] w-full">
          {activityTrend.length === 0 ? (
            <div className="h-full flex items-center justify-center text-slate-400 dark:text-slate-500 text-xs">
              No activity logs recorded.
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityTrend} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="logsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="scansGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                <XAxis dataKey="date" tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <YAxis tick={{ fontSize: 9 }} stroke="#94A3B8" />
                <Tooltip 
                  contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '12px', fontSize: '11px', color: '#fff' }}
                  labelStyle={{ fontWeight: 'bold' }}
                />
                <Area type="monotone" dataKey="wellnessLogs" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#logsGrad)" name="Wellness Logs" />
                <Area type="monotone" dataKey="aiScans" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#scansGrad)" name="AI Scans" />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </GlassCard>

      {/* User Management Section */}
      <GlassCard className="space-y-6">
        <div>
          <h3 className="text-lg font-bold font-display">User Accounts Management</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500">Monitor platform users and delete inactive or faulty profiles</p>
        </div>

        <div className="overflow-x-auto">
          {users.length === 0 ? (
            <div className="text-center py-6 text-slate-400">No users registered on the platform.</div>
          ) : (
            <table className="w-full text-left text-xs font-sans">
              <thead>
                <tr className="text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
                  <th className="py-2.5">Name</th>
                  <th className="py-2.5">Email</th>
                  <th className="py-2.5">Joined Date</th>
                  <th className="py-2.5">Role</th>
                  <th className="py-2.5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-600 dark:text-slate-300">
                {users.map((item) => (
                  <tr key={item._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                    <td className="py-3 font-semibold text-slate-800 dark:text-white">{item.name}</td>
                    <td className="py-3 font-mono">{item.email}</td>
                    <td className="py-3">{new Date(item.createdAt).toLocaleDateString()}</td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full font-bold ${
                        item.role === 'admin' ? 'text-accent bg-accent/15' : 'text-slate-500 bg-slate-500/10'
                      }`}>
                        {item.role}
                      </span>
                    </td>
                    <td className="py-3 text-center">
                      <button
                        onClick={() => handleDeleteUser(item._id, item.name)}
                        disabled={item.role === 'admin'}
                        className={`p-1.5 rounded-lg border transition-all ${
                          item.role === 'admin'
                            ? 'text-slate-300 dark:text-slate-700 border-transparent cursor-not-allowed'
                            : 'text-slate-400 border-slate-200/50 hover:text-rose-500 hover:border-rose-100 hover:bg-rose-500/5 dark:border-slate-800 dark:hover:text-rose-500'
                        }`}
                      >
                        <IoTrashOutline className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </GlassCard>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
};

export default AdminDashboard;
