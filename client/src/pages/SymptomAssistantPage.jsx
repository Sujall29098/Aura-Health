import React, { useState, useEffect } from 'react';
import axios from 'axios';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  IoPulseOutline, 
  IoCalendarOutline, 
  IoPersonOutline, 
  IoDocumentTextOutline,
  IoAlertCircleOutline,
  IoTrashOutline
} from 'react-icons/io5';

// A simple custom markdown parser to render AI structured outputs beautifully
const GuidedResponseRenderer = ({ text }) => {
  if (!text) return null;

  const lines = text.split('\n');
  const renderedElements = [];
  let currentList = [];

  const flushList = (key) => {
    if (currentList.length > 0) {
      renderedElements.push(
        <ul key={`list-${key}`} className="space-y-2.5 my-4 pl-5 list-disc text-slate-600 dark:text-slate-300 font-sans text-sm">
          {currentList}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();

    // Headers
    if (trimmed.startsWith('### ')) {
      flushList(index);
      const title = trimmed.replace('### ', '');
      renderedElements.push(
        <h4 key={index} className="text-base font-bold font-display text-slate-800 dark:text-white mt-6 mb-3 border-l-3 border-primary pl-3">
          {title}
        </h4>
      );
    } 
    // Alert Boxes
    else if (trimmed.startsWith('> [!IMPORTANT]') || trimmed.startsWith('> [!CAUTION]') || trimmed.startsWith('> [!NOTE]')) {
      flushList(index);
      let alertType = 'info';
      let borderCol = 'border-sky-500 bg-sky-500/5';
      let textCol = 'text-sky-800 dark:text-sky-300';
      if (trimmed.includes('CAUTION')) {
        alertType = 'caution';
        borderCol = 'border-rose-500 bg-rose-500/5';
        textCol = 'text-rose-800 dark:text-rose-300';
      } else if (trimmed.includes('IMPORTANT')) {
        alertType = 'important';
        borderCol = 'border-amber-500 bg-amber-500/5';
        textCol = 'text-amber-800 dark:text-amber-300';
      }

      renderedElements.push(
        <div key={index} className={`p-4 rounded-xl border-l-4 ${borderCol} ${textCol} my-4 text-xs font-sans leading-relaxed`}>
          <strong>{alertType.toUpperCase()}:</strong> {trimmed.replace(/^>\s*\[!.*?\]\s*/, '')}
        </div>
      );
    } 
    // Double quotes inside alerts
    else if (trimmed.startsWith('>')) {
      flushList(index);
      renderedElements.push(
        <blockquote key={index} className="pl-4 border-l-4 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 italic my-4 text-sm font-sans">
          {trimmed.replace(/^>\s*/, '')}
        </blockquote>
      );
    }
    // Bullet Lists
    else if (trimmed.startsWith('- ')) {
      const content = trimmed.replace('- ', '');
      // Format bold segments
      const parts = content.split('**');
      const formatted = parts.map((part, idx) => {
        return idx % 2 === 1 ? <strong key={idx} className="font-bold text-slate-800 dark:text-white">{part}</strong> : part;
      });
      currentList.push(<li key={`li-${index}`} className="leading-relaxed">{formatted}</li>);
    } 
    // Regular paragraphs
    else if (trimmed !== '') {
      flushList(index);
      const parts = trimmed.split('**');
      const formatted = parts.map((part, idx) => {
        return idx % 2 === 1 ? <strong key={idx} className="font-bold text-slate-800 dark:text-white">{part}</strong> : part;
      });
      renderedElements.push(
        <p key={index} className="text-sm text-slate-600 dark:text-slate-300 font-sans leading-relaxed my-3">
          {formatted}
        </p>
      );
    }
  });

  flushList('final');
  return <div className="space-y-1">{renderedElements}</div>;
};

const SymptomAssistantPage = () => {
  const [symptomInput, setSymptomInput] = useState('');
  const [duration, setDuration] = useState('');
  const [age, setAge] = useState('');
  const [generalConditions, setGeneralConditions] = useState('');
  const [history, setHistory] = useState([]);
  const [activeLog, setActiveLog] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [toast, setToast] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoadingHistory(true);
      const res = await axios.get(`${API_URL}/symptoms`);
      if (res.data.success) {
        setHistory(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching symptoms history:', err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!symptomInput || !duration || !age) {
      setToast({ type: 'error', message: 'Please enter symptoms, duration, and age.' });
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post(`${API_URL}/symptoms`, {
        symptomInput,
        duration,
        age: Number(age),
        generalConditions: generalConditions || 'None',
      });

      if (res.data.success) {
        setToast({ type: 'success', message: 'Symptom analysis completed!' });
        setActiveLog(res.data.data);
        setSymptomInput('');
        setDuration('');
        setGeneralConditions('');
        fetchHistory(); // Refresh history
      }
    } catch (err) {
      setToast({ type: 'error', message: err.response?.data?.message || 'Error occurred.' });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Delete this record from history?')) return;

    try {
      const res = await axios.delete(`${API_URL}/symptoms/${id}`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'Record deleted.' });
        if (activeLog?._id === id) setActiveLog(null);
        fetchHistory();
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Could not delete record.' });
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Input Form Column */}
      <div className="lg:col-span-2 space-y-6">
        <GlassCard className="space-y-6">
          <div className="flex items-center space-x-3 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="p-2 bg-primary/10 text-primary rounded-xl">
              <IoPulseOutline className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display">Symptom Assistant</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500">Provide details for safe, educational AI guidance</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Describe your symptoms
              </label>
              <textarea
                value={symptomInput}
                onChange={(e) => setSymptomInput(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm min-h-[100px] resize-none"
                placeholder="e.g. Headache, throat pain, dry cough, slight body temperature..."
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Duration (How long?)
                </label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. 2 days, 1 week"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Age of the patient
                </label>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                  placeholder="e.g. 26"
                  min="1"
                  max="120"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Existing Conditions (Allergies/History - Optional)
              </label>
              <input
                type="text"
                value={generalConditions}
                onChange={(e) => setGeneralConditions(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-sm"
                placeholder="e.g. Dust allergy, high blood pressure"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-4 rounded-xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-[1.01] active:scale-95 transition-all shadow-md shadow-primary/20 flex items-center justify-center space-x-2"
            >
              {submitting ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>AI Assistant is thinking...</span>
                </>
              ) : (
                <>
                  <IoPulseOutline className="w-5 h-5" />
                  <span>Analyze Symptoms</span>
                </>
              )}
            </button>
          </form>
        </GlassCard>

        {/* Display Active AI Response */}
        {activeLog && (
          <GlassCard className="space-y-4 border border-primary/25 dark:border-primary/20 bg-gradient-to-b from-white/80 to-white/40 dark:from-slate-900/80 dark:to-slate-900/40 animate-slide-up">
            <div className="flex justify-between items-center border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
              <h3 className="text-lg font-bold font-display text-slate-800 dark:text-white flex items-center space-x-2">
                <span>Guided AI Suggestion</span>
              </h3>
              <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500 font-mono">
                {new Date(activeLog.createdAt).toLocaleDateString()}
              </span>
            </div>

            {/* AI parsed output */}
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <GuidedResponseRenderer text={activeLog.aiResponse} />
            </div>
          </GlassCard>
        )}

        {/* Warning callout */}
        <div className="p-5 rounded-xl border border-amber-200/40 bg-amber-500/5 text-amber-600 dark:text-amber-400 flex items-start space-x-3.5 text-xs font-sans leading-relaxed">
          <IoAlertCircleOutline className="w-6 h-6 flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <strong>Important Educational Disclaimer:</strong>
            <p>
              AuraHealth AI suggestions are educational guidelines for wellness awareness. They are <strong>NOT</strong> medical diagnostics, treatment recommendations, or prescriptions. For accurate advice, emergency help, or clinical diagnoses, always consult a licensed doctor or visit a hospital.
            </p>
          </div>
        </div>
      </div>

      {/* History Side Panel */}
      <GlassCard className="space-y-6 h-fit">
        <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4 flex items-center space-x-2">
          <IoCalendarOutline className="w-5 h-5 text-slate-400" />
          <span>Symptom Scan History</span>
        </h3>

        {loadingHistory ? (
          <div className="py-12 flex justify-center">
            <LoadingSpinner size="md" />
          </div>
        ) : history.length === 0 ? (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm font-sans">
            No symptoms scanned yet. Use the form to submit.
          </div>
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {history.map((log) => (
              <div
                key={log._id}
                onClick={() => setActiveLog(log)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left space-y-2.5 ${
                  activeLog?._id === log._id
                    ? 'border-primary bg-primary/5 dark:bg-primary/10'
                    : 'border-slate-200/50 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 line-clamp-1 font-display max-w-[80%]">
                    {log.symptomInput}
                  </span>
                  <button
                    onClick={(e) => handleDelete(log._id, e)}
                    className="p-1 text-slate-400 hover:text-rose-500 dark:text-slate-500 transition-colors"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-mono">
                  <div className="flex items-center space-x-1">
                    <IoPersonOutline className="w-3.5 h-3.5" />
                    <span>Age {log.age}</span>
                  </div>
                  <span>{new Date(log.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        )}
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

export default SymptomAssistantPage;
