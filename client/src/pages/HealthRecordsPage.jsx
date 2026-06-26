import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  IoMedicalOutline, 
  IoScaleOutline, 
  IoBodyOutline, 
  IoWaterOutline,
  IoCheckmarkCircleOutline
} from 'react-icons/io5';

const HealthRecordsPage = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bloodGroup, setBloodGroup] = useState('Unknown');
  const [allergiesText, setAllergiesText] = useState('');
  const [medicalNotes, setMedicalNotes] = useState('');
  
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [recordExists, setRecordExists] = useState(false);
  const [toast, setToast] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchHealthRecord();
  }, []);

  const fetchHealthRecord = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/health`);
      if (res.data.success && res.data.data) {
        const record = res.data.data;
        setHeight(record.height || '');
        setWeight(record.weight || '');
        setBloodGroup(record.bloodGroup || 'Unknown');
        setAllergiesText(record.allergies?.join(', ') || '');
        setMedicalNotes(record.medicalNotes || '');
        setRecordExists(true);
      } else {
        setRecordExists(false);
      }
    } catch (err) {
      console.error('Error fetching health record:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!height || !weight || !bloodGroup) {
      setToast({ type: 'error', message: 'Height, Weight, and Blood Group are required.' });
      return;
    }

    const allergies = allergiesText
      .split(',')
      .map((item) => item.trim())
      .filter((item) => item !== '');

    try {
      setSubmitting(true);
      const res = await axios.post(`${API_URL}/health`, {
        height: Number(height),
        weight: Number(weight),
        bloodGroup,
        allergies,
        medicalNotes,
      });

      if (res.data.success) {
        setToast({ type: 'success', message: 'Health record saved successfully!' });
        setRecordExists(true);
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to save health record.' });
    } finally {
      setSubmitting(false);
    }
  };

  // BMI calculations
  let bmi = 0;
  let bmiClass = '';
  let bmiColor = 'text-slate-400';
  let bmiBg = 'bg-slate-500/10';

  if (height && weight) {
    const heightInMeters = Number(height) / 100;
    bmi = (Number(weight) / (heightInMeters * heightInMeters)).toFixed(1);

    if (bmi < 18.5) {
      bmiClass = 'Underweight';
      bmiColor = 'text-sky-500';
      bmiBg = 'bg-sky-500/10';
    } else if (bmi >= 18.5 && bmi < 24.9) {
      bmiClass = 'Normal';
      bmiColor = 'text-success';
      bmiBg = 'bg-success/10';
    } else if (bmi >= 25 && bmi < 29.9) {
      bmiClass = 'Overweight';
      bmiColor = 'text-warning';
      bmiBg = 'bg-warning/10';
    } else {
      bmiClass = 'Obese';
      bmiColor = 'text-danger';
      bmiBg = 'bg-danger/10';
    }
  }

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Column */}
      <div className="lg:col-span-2">
        <GlassCard className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <IoMedicalOutline className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display">Manage Health Records</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">
                Setup your health profile details for customized reports
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Height (in cm)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <IoBodyOutline className="w-5 h-5" />
                  </span>
                  <input
                    type="number"
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="e.g. 175"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Weight (in kg)
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                    <IoScaleOutline className="w-5 h-5" />
                  </span>
                  <input
                    type="number"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                    placeholder="e.g. 70"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Blood Group
                </label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm appearance-none"
                >
                  {['Unknown', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map((group) => (
                    <option key={group} value={group} className="dark:bg-slate-900">
                      {group}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Allergies (comma separated)
                </label>
                <input
                  type="text"
                  value={allergiesText}
                  onChange={(e) => setAllergiesText(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. Peanuts, Dust, Penicillin"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Personal Medical Notes (Surgeries, Conditions, etc.)
              </label>
              <textarea
                value={medicalNotes}
                onChange={(e) => setMedicalNotes(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm min-h-[120px] resize-none"
                placeholder="Write any health notes or custom history records here..."
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <LoadingSpinner size="sm" />
              ) : (
                <>
                  <IoCheckmarkCircleOutline className="w-5 h-5" />
                  <span>{recordExists ? 'Update Health Record' : 'Save Health Record'}</span>
                </>
              )}
            </button>
          </form>
        </GlassCard>
      </div>

      {/* Snapshot Column */}
      <div className="space-y-6">
        {/* BMI Calculator Widget */}
        <GlassCard className="space-y-6 text-center">
          <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            Body Mass Index (BMI)
          </h3>

          {bmi > 0 ? (
            <div className="space-y-6 py-2">
              <div className="space-y-2">
                <span className="text-5xl font-extrabold font-display tracking-tight text-slate-800 dark:text-white">
                  {bmi}
                </span>
                <span className="text-xs text-slate-400 dark:text-slate-500 uppercase tracking-wider block font-semibold">
                  Calculated BMI Value
                </span>
              </div>

              <div className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold ${bmiColor} ${bmiBg}`}>
                {bmiClass}
              </div>

              {/* Graphical Scale */}
              <div className="space-y-2">
                <div className="h-2.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden flex">
                  <div className="h-full bg-sky-400" style={{ width: '20%' }}></div>
                  <div className="h-full bg-emerald-500" style={{ width: '30%' }}></div>
                  <div className="h-full bg-amber-500" style={{ width: '25%' }}></div>
                  <div className="h-full bg-rose-500" style={{ width: '25%' }}></div>
                </div>
                <div className="flex justify-between text-[9px] font-bold text-slate-400 uppercase tracking-wider px-1">
                  <span>18.5</span>
                  <span>25</span>
                  <span>30</span>
                </div>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
                A healthy BMI is between 18.5 and 24.9. Maintaining normal weight supports cardiovascular health.
              </p>
            </div>
          ) : (
            <div className="py-8 text-slate-400 dark:text-slate-500 text-sm font-sans">
              Enter your Height and Weight to see BMI estimation details.
            </div>
          )}
        </GlassCard>

        {/* Quick Health Summary Checklist */}
        <GlassCard className="space-y-5">
          <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            Health Checklists
          </h3>
          <ul className="space-y-3.5 text-xs text-slate-500 dark:text-slate-400 font-sans">
            <li className="flex items-center space-x-2">
              <IoWaterOutline className="w-5 h-5 text-secondary flex-shrink-0" />
              <span>Log daily hydration intake targets (2.5L+)</span>
            </li>
            <li className="flex items-center space-x-2">
              <IoBodyOutline className="w-5 h-5 text-accent flex-shrink-0" />
              <span>Keep allergies & clinical history up-to-date</span>
            </li>
            <li className="flex items-center space-x-2">
              <IoMedicalOutline className="w-5 h-5 text-primary flex-shrink-0" />
              <span>Generate weekly summaries from tracker logs</span>
            </li>
          </ul>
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

export default HealthRecordsPage;
