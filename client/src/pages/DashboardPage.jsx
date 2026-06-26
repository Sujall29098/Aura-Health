import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import StatCard from '../components/StatCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { 
  IoPulseOutline, 
  IoWaterOutline, 
  IoSunnyOutline,
  IoFitnessOutline,
  IoArrowForwardCircleOutline,
  IoAlertCircleOutline
} from 'react-icons/io5';

const DashboardPage = () => {
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState(null);
  const [healthRecord, setHealthRecord] = useState(null);
  const [recentReport, setRecentReport] = useState(null);
  const [error, setError] = useState('');

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      
      // Fetch wellness stats (last 7 days)
      const statsRes = await axios.get(`${API_URL}/wellness/analytics?days=7`);
      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }

      // Fetch health profile record
      const recordRes = await axios.get(`${API_URL}/health`);
      if (recordRes.data.success) {
        setHealthRecord(recordRes.data.data);
      }

      // Fetch reports
      const reportsRes = await axios.get(`${API_URL}/reports`);
      if (reportsRes.data.success && reportsRes.data.data.length > 0) {
        setRecentReport(reportsRes.data.data[0]);
      }

      setError('');
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
      setError('Could not load all dashboard data. Please make sure the server is running.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  const score = stats?.currentWellnessScore || 0;
  let scoreColor = 'text-primary';
  let scoreBg = 'bg-primary/10';
  let scoreStatus = 'Neutral';

  if (score >= 80) {
    scoreColor = 'text-success';
    scoreBg = 'bg-success/15';
    scoreStatus = 'Excellent';
  } else if (score >= 60) {
    scoreColor = 'text-warning';
    scoreBg = 'bg-warning/15';
    scoreStatus = 'Moderate';
  } else if (score > 0) {
    scoreColor = 'text-danger';
    scoreBg = 'bg-danger/15';
    scoreStatus = 'Needs Attention';
  }

  return (
    <div className="space-y-8">
      {error && (
        <div className="p-4 rounded-xl border border-rose-200/50 bg-rose-500/5 text-rose-500 text-sm flex items-center space-x-2">
          <IoAlertCircleOutline className="w-5 h-5 flex-shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Main KPI Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Avg Sleep"
          value={stats?.averageSleep || '0'}
          unit="hrs"
          icon={IoSunnyOutline}
          trend={Number(stats?.averageSleep) >= 7 ? 'Optimal rest' : 'Need more sleep'}
          trendType={Number(stats?.averageSleep) >= 7 ? 'up' : 'down'}
          color="primary"
        />
        <StatCard
          title="Avg Hydration"
          value={stats?.averageWater || '0'}
          unit="ml"
          icon={IoWaterOutline}
          trend={Number(stats?.averageWater) >= 2000 ? 'Well hydrated' : 'Hydration low'}
          trendType={Number(stats?.averageWater) >= 2000 ? 'up' : 'down'}
          color="secondary"
        />
        <StatCard
          title="Avg Exercise"
          value={stats?.averageExercise || '0'}
          unit="mins"
          icon={IoFitnessOutline}
          trend={Number(stats?.averageExercise) >= 30 ? 'Active lifestyle' : 'Slightly sedentary'}
          trendType={Number(stats?.averageExercise) >= 30 ? 'up' : 'down'}
          color="accent"
        />
        <StatCard
          title="Symptom Scans"
          value={stats?.logs?.length || '0'}
          unit="entries"
          icon={IoPulseOutline}
          trend="Logged habits"
          trendType="neutral"
          color="success"
        />
      </div>

      {/* Analytics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Wellness score card */}
        <GlassCard className="flex flex-col justify-between items-center text-center space-y-6 p-8">
          <div className="space-y-1.5 w-full">
            <h3 className="text-lg font-bold font-display">Health score</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider font-semibold">Weekly Wellness Average</p>
          </div>

          <div className={`w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 border-white/10 ${scoreBg} transition-all`}>
            <span className={`text-4xl font-extrabold font-display ${scoreColor}`}>{score || '--'}</span>
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-1">out of 100</span>
          </div>

          <div className="space-y-1">
            <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${scoreColor} ${scoreBg}`}>
              {scoreStatus}
            </span>
            <p className="text-xs text-slate-500 dark:text-slate-400 max-w-[200px] mx-auto mt-2 leading-relaxed">
              Based on logged sleep, water intake, daily exercise, and mood logs.
            </p>
          </div>

          <Link
            to="/wellness-tracker"
            className="flex items-center space-x-2 text-sm font-semibold text-primary hover:text-primary-light transition-colors group"
          >
            <span>Log Daily Activity</span>
            <IoArrowForwardCircleOutline className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </GlassCard>

        {/* Health Profile Snapshot */}
        <GlassCard className="space-y-6">
          <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <h3 className="text-lg font-bold font-display">Health Profile</h3>
            <Link to="/health-records" className="text-xs font-semibold text-primary hover:underline">
              Edit Profile
            </Link>
          </div>

          {healthRecord ? (
            <div className="grid grid-cols-2 gap-6 pt-2">
              <div className="space-y-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Height</span>
                <p className="text-lg font-bold font-display">{healthRecord.height} <span className="text-sm font-medium text-slate-400">cm</span></p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Weight</span>
                <p className="text-lg font-bold font-display">{healthRecord.weight} <span className="text-sm font-medium text-slate-400">kg</span></p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Blood Group</span>
                <p className="text-lg font-bold font-display text-rose-500">{healthRecord.bloodGroup}</p>
              </div>
              <div className="space-y-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Allergies</span>
                <p className="text-sm font-semibold truncate text-amber-500">
                  {healthRecord.allergies?.length > 0 ? healthRecord.allergies.join(', ') : 'None logged'}
                </p>
              </div>
              <div className="col-span-2 space-y-1">
                <span className="text-xs text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">Medical Notes</span>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed font-sans">
                  {healthRecord.medicalNotes || 'No notes saved yet. Add notes under health records.'}
                </p>
              </div>
            </div>
          ) : (
            <div className="h-48 flex flex-col items-center justify-center text-center space-y-4">
              <p className="text-sm text-slate-400 dark:text-slate-500 max-w-[200px]">
                You haven't setup your medical health record profile yet.
              </p>
              <Link
                to="/health-records"
                className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-light transition-all"
              >
                Create Health Record
              </Link>
            </div>
          )}
        </GlassCard>

        {/* AI summary snippet */}
        <GlassCard className="space-y-6 flex flex-col justify-between">
          <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <h3 className="text-lg font-bold font-display">Recent AI Guidance</h3>
            <Link to="/ai-summary" className="text-xs font-semibold text-primary hover:underline">
              View History
            </Link>
          </div>

          <div className="flex-grow flex flex-col justify-center">
            {recentReport ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/40 dark:border-slate-800/40">
                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-6 leading-relaxed font-sans">
                    {recentReport.summary.replace(/#+\s+/g, '')}
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 italic text-right">
                  Generated on {new Date(recentReport.createdAt).toLocaleDateString()}
                </p>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <p className="text-sm text-slate-400 dark:text-slate-500 max-w-[220px] mx-auto">
                  Generate your first AI health analysis from logs to see guided feedback.
                </p>
                <Link
                  to="/ai-summary"
                  className="inline-block px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-light transition-all"
                >
                  Generate Summary
                </Link>
              </div>
            )}
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800/80 pt-4 flex justify-between items-center">
            <span className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Symptom Quick Check</span>
            <Link
              to="/symptom-assistant"
              className="text-xs font-bold text-accent hover:text-accent-light flex items-center space-x-1"
            >
              <span>Scan symptoms</span>
              <IoArrowForwardCircleOutline className="w-4 h-4" />
            </Link>
          </div>
        </GlassCard>
      </div>

      {/* Quick Insights Section */}
      <GlassCard className="space-y-6">
        <h3 className="text-lg font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
          Quick Insights & Health Tips
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start space-x-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
            <div className="p-2 bg-primary/10 dark:bg-primary/20 text-primary rounded-lg mt-0.5">
              <IoWaterOutline className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold font-display text-primary">Hydration Intake</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Drinking 2L+ of water daily boosts energy levels, supports mental clarity, and regulates digestion. Keep a bottle on your desk.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 rounded-xl bg-accent/5 border border-accent/10">
            <div className="p-2 bg-accent/10 dark:bg-accent/20 text-accent rounded-lg mt-0.5">
              <IoSunnyOutline className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold font-display text-accent">Healthy Rest</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Consistent sleep (7-8 hours) strengthens your immune system. Try to sleep and wake at the same time even on weekends.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4 p-4 rounded-xl bg-secondary/5 border border-secondary/10">
            <div className="p-2 bg-secondary/10 dark:bg-secondary/20 text-secondary rounded-lg mt-0.5">
              <IoFitnessOutline className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h4 className="text-sm font-bold font-display text-secondary">Physical Fitness</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                Aim for 30 minutes of moderate activity like walking. It reduces stress and enhances mood by stimulating endorphin production.
              </p>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default DashboardPage;
