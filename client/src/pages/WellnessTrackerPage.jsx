import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  BarChart, Bar, 
  LineChart, Line, 
  AreaChart, Area, 
  XAxis, YAxis, 
  CartesianGrid, Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  IoBarChartOutline, 
  IoAddCircleOutline, 
  IoSunnyOutline, 
  IoWaterOutline, 
  IoFitnessOutline, 
  IoHeartOutline 
} from 'react-icons/io5';

const WellnessTrackerPage = () => {
  const [sleepHours, setSleepHours] = useState('');
  const [waterIntake, setWaterIntake] = useState('');
  const [exerciseMinutes, setExerciseMinutes] = useState('');
  const [mood, setMood] = useState('Neutral');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState(null);
  const [activeTab, setActiveTab] = useState('Sleep');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/wellness?limit=14`);
      if (res.data.success) {
        // Data comes chronological ordered from backend ready for charting
        setLogs(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching logs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!sleepHours || !waterIntake || !exerciseMinutes || !mood) {
      setToast({ type: 'error', message: 'All inputs are required.' });
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post(`${API_URL}/wellness`, {
        sleepHours: Number(sleepHours),
        waterIntake: Number(waterIntake),
        exerciseMinutes: Number(exerciseMinutes),
        mood,
        date: new Date(date),
      });

      if (res.data.success) {
        setToast({ type: 'success', message: res.data.message });
        setSleepHours('');
        setWaterIntake('');
        setExerciseMinutes('');
        setMood('Neutral');
        fetchLogs();
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Could not log daily activities.' });
    } finally {
      setSubmitting(false);
    }
  };

  // Process data for charts
  const chartData = logs.map((log) => ({
    date: new Date(log.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    Sleep: log.sleepHours,
    Water: log.waterIntake,
    Exercise: log.exerciseMinutes,
    Score: log.wellnessScore,
  }));

  const chartTabs = ['Sleep', 'Water', 'Exercise', 'Wellness Score'];

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Log Form Column */}
      <div className="space-y-6">
        <GlassCard className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <IoAddCircleOutline className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display">Log Daily Activity</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Record wellness data for health scores</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Select Log Date
              </label>
              <input
                type="date"
                value={date}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Sleep Hours
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <IoSunnyOutline className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  step="0.5"
                  value={sleepHours}
                  onChange={(e) => setSleepHours(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. 7.5"
                  min="0"
                  max="24"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Water Intake (in ml)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <IoWaterOutline className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={waterIntake}
                  onChange={(e) => setWaterIntake(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. 2000"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Exercise Duration (in minutes)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <IoFitnessOutline className="w-5 h-5" />
                </span>
                <input
                  type="number"
                  value={exerciseMinutes}
                  onChange={(e) => setExerciseMinutes(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. 45"
                  min="0"
                  required
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Daily Mood
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                  <IoHeartOutline className="w-5 h-5" />
                </span>
                <select
                  value={mood}
                  onChange={(e) => setMood(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm appearance-none"
                >
                  {['Excellent', 'Good', 'Neutral', 'Bad', 'Terrible'].map((m) => (
                    <option key={m} value={m} className="dark:bg-slate-900">
                      {m}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center space-x-2 mt-2"
            >
              {submitting ? <LoadingSpinner size="sm" /> : 'Log Activity'}
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Charts Grid Column */}
      <div className="lg:col-span-2 space-y-6">
        <GlassCard className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <IoBarChartOutline className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display">Wellness Analytics</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Weekly progress and health statistics</p>
              </div>
            </div>

            {/* Tab Toggles */}
            <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-800/60 p-1 rounded-xl w-fit">
              {chartTabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    activeTab === tab
                      ? 'bg-white dark:bg-slate-700 text-slate-800 dark:text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Chart Display Area */}
          <div className="h-[320px] w-full">
            {chartData.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 text-sm font-sans">
                No logs recorded yet. Submit your first daily log on the left.
              </div>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                {activeTab === 'Sleep' ? (
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="sleepGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F52BA" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#0F52BA" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <Tooltip 
                      contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Bar dataKey="Sleep" fill="url(#sleepGrad)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                ) : activeTab === 'Water' ? (
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="waterGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14B8A6" stopOpacity={0.4}/>
                        <stop offset="95%" stopColor="#14B8A6" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <Tooltip 
                      contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="Water" stroke="#14B8A6" strokeWidth={3} fillOpacity={1} fill="url(#waterGrad)" />
                  </AreaChart>
                ) : activeTab === 'Exercise' ? (
                  <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="exGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <Tooltip 
                      contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Bar dataKey="Exercise" fill="url(#exGrad)" radius={[6, 6, 0, 0]} />
                  </BarChart>
                ) : (
                  <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0F52BA" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" className="dark:stroke-slate-800" />
                    <XAxis dataKey="date" tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <YAxis tick={{ fontSize: 10 }} stroke="#94A3B8" />
                    <Tooltip 
                      contentStyle={{ background: '#0F172A', border: 'none', borderRadius: '12px', fontSize: '12px', color: '#fff' }}
                      labelStyle={{ fontWeight: 'bold' }}
                    />
                    <Area type="monotone" dataKey="Score" stroke="#8B5CF6" strokeWidth={3} fillOpacity={1} fill="url(#scoreGrad)" />
                  </AreaChart>
                )}
              </ResponsiveContainer>
            )}
          </div>
        </GlassCard>

        {/* History log logs summary table */}
        <GlassCard className="space-y-4">
          <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            Recent Logs Entries
          </h3>

          <div className="overflow-x-auto">
            {logs.length === 0 ? (
              <div className="text-center py-6 text-slate-400 dark:text-slate-500 text-sm">
                No history to show.
              </div>
            ) : (
              <table className="w-full text-left text-xs font-sans">
                <thead>
                  <tr className="text-slate-400 dark:text-slate-500 uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-2">
                    <th className="py-2.5">Date</th>
                    <th className="py-2.5">Sleep</th>
                    <th className="py-2.5">Water</th>
                    <th className="py-2.5">Exercise</th>
                    <th className="py-2.5">Mood</th>
                    <th className="py-2.5">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/50 text-slate-600 dark:text-slate-300">
                  {logs.slice().reverse().map((log) => (
                    <tr key={log._id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/20">
                      <td className="py-3 font-semibold">{new Date(log.date).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</td>
                      <td className="py-3">{log.sleepHours} hrs</td>
                      <td className="py-3">{log.waterIntake} ml</td>
                      <td className="py-3">{log.exerciseMinutes} mins</td>
                      <td className="py-3">
                        <span className={`px-2 py-0.5 rounded-full font-bold ${
                          log.mood === 'Excellent' ? 'text-emerald-500 bg-emerald-500/10' :
                          log.mood === 'Good' ? 'text-teal-500 bg-teal-500/10' :
                          log.mood === 'Neutral' ? 'text-sky-500 bg-sky-500/10' :
                          log.mood === 'Bad' ? 'text-amber-500 bg-amber-500/10' : 'text-rose-500 bg-rose-500/10'
                        }`}>
                          {log.mood}
                        </span>
                      </td>
                      <td className="py-3 font-bold text-slate-800 dark:text-white">{log.wellnessScore}/100</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </GlassCard>
      </div>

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

export default WellnessTrackerPage;
