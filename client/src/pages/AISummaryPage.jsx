import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';
import Toast from '../components/Toast';
import { 
  IoDocumentTextOutline, 
  IoDownloadOutline, 
  IoSparklesOutline, 
  IoTrashOutline,
  IoCalendarClearOutline,
  IoPersonOutline,
  IoInformationCircleOutline
} from 'react-icons/io5';

// Reuse our custom markdown parser to display the AI summary report beautifully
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

    if (trimmed.startsWith('### ')) {
      flushList(index);
      const title = trimmed.replace('### ', '');
      renderedElements.push(
        <h4 key={index} className="text-base font-bold font-display text-slate-800 dark:text-white mt-6 mb-3 border-l-3 border-secondary pl-3">
          {title}
        </h4>
      );
    } else if (trimmed.startsWith('- ')) {
      const content = trimmed.replace('- ', '');
      const parts = content.split('**');
      const formatted = parts.map((part, idx) => {
        return idx % 2 === 1 ? <strong key={idx} className="font-bold text-slate-800 dark:text-white">{part}</strong> : part;
      });
      currentList.push(<li key={`li-${index}`} className="leading-relaxed">{formatted}</li>);
    } else if (trimmed !== '') {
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

const AISummaryPage = () => {
  const [reports, setReports] = useState([]);
  const [activeReport, setActiveReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [toast, setToast] = useState(null);
  const [healthRecord, setHealthRecord] = useState(null);

  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

  useEffect(() => {
    fetchReports();
    fetchHealthRecord();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/reports`);
      if (res.data.success) {
        setReports(res.data.data);
        if (res.data.data.length > 0) {
          setActiveReport(res.data.data[0]);
        }
      }
    } catch (err) {
      console.error('Error fetching reports:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchHealthRecord = async () => {
    try {
      const res = await axios.get(`${API_URL}/health`);
      if (res.data.success) {
        setHealthRecord(res.data.data);
      }
    } catch (err) {
      console.error('Error fetching health record:', err);
    }
  };

  const handleGenerateReport = async () => {
    try {
      setGenerating(true);
      const res = await axios.post(`${API_URL}/reports`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'Report generated successfully!' });
        fetchReports(); // Refresh history list and set as active
      }
    } catch (err) {
      setToast({
        type: 'error',
        message: err.response?.data?.message || 'Failed to generate report. Make sure you have wellness logs.',
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this report?')) return;

    try {
      const res = await axios.delete(`${API_URL}/reports/${id}`);
      if (res.data.success) {
        setToast({ type: 'success', message: 'Report deleted.' });
        if (activeReport?._id === id) setActiveReport(null);
        fetchReports();
      }
    } catch (err) {
      setToast({ type: 'error', message: 'Failed to delete report.' });
    }
  };

  // Modern jsPDF generation with word wrapping
  const handleDownloadPDF = () => {
    if (!activeReport) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    let currentY = 20;

    // Report Header Styling
    doc.setFillColor(15, 82, 186); // primary color
    doc.rect(0, 0, pageWidth, 40, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(22);
    doc.text('AURAHEALTH SMART REPORT', 15, 25);
    doc.setFontSize(10);
    doc.setFont('Helvetica', 'normal');
    doc.text('AI-Generated Personalized Health Trends Summary', 15, 33);

    currentY = 55;

    // Patient Details Card
    doc.setFillColor(248, 250, 252);
    doc.rect(15, currentY, pageWidth - 30, 30, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(15, currentY, pageWidth - 30, 30, 'S');

    doc.setFontSize(9);
    doc.setTextColor(148, 163, 184);
    doc.text('REPORT GENERATED ON:', 20, currentY + 8);
    doc.setTextColor(71, 85, 105);
    doc.setFont('Helvetica', 'bold');
    doc.text(new Date(activeReport.createdAt).toLocaleDateString(), 20, currentY + 14);

    doc.setFont('Helvetica', 'normal');
    doc.setTextColor(148, 163, 184);
    doc.text('PATIENT PROFILE:', 100, currentY + 8);
    
    doc.setTextColor(71, 85, 105);
    doc.setFont('Helvetica', 'bold');
    const heightText = healthRecord ? `${healthRecord.height} cm` : '--';
    const weightText = healthRecord ? `${healthRecord.weight} kg` : '--';
    const bloodGroupText = healthRecord ? healthRecord.bloodGroup : '--';
    doc.text(`H: ${heightText}  |  W: ${weightText}  |  BG: ${bloodGroupText}`, 100, currentY + 14);

    doc.setTextColor(148, 163, 184);
    doc.setFont('Helvetica', 'normal');
    doc.text('LOGS ANALYZED:', 20, currentY + 24);
    doc.setTextColor(71, 85, 105);
    doc.setFont('Helvetica', 'bold');
    doc.text(`${activeReport.logsAnalyzed || 0} Entries`, 55, currentY + 24);

    currentY = 100;

    // Parse markdown lines and print in PDF
    const textLines = activeReport.summary.split('\n');
    doc.setTextColor(30, 41, 59);

    textLines.forEach((line) => {
      const trimmed = line.trim();
      if (!trimmed) {
        currentY += 4;
        return;
      }

      if (trimmed.startsWith('### ')) {
        const header = trimmed.replace('### ', '');
        doc.setFont('Helvetica', 'bold');
        doc.setFontSize(13);
        doc.setTextColor(15, 82, 186); // primary
        currentY += 8;
        doc.text(header, 15, currentY);
        currentY += 6;
      } else if (trimmed.startsWith('- ')) {
        const item = trimmed.replace('- ', '• ');
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(71, 85, 105);
        
        const splitText = doc.splitTextToSize(item, pageWidth - 35);
        splitText.forEach((textLine) => {
          doc.text(textLine, 20, currentY);
          currentY += 5;
        });
      } else {
        doc.setFont('Helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(51, 65, 85);

        const splitText = doc.splitTextToSize(trimmed, pageWidth - 30);
        splitText.forEach((textLine) => {
          doc.text(textLine, 15, currentY);
          currentY += 5.5;
        });
      }

      // Handle page break
      if (currentY > 270) {
        doc.addPage();
        currentY = 20;
      }
    });

    // Disclaimer Section at bottom
    currentY += 15;
    if (currentY > 260) {
      doc.addPage();
      currentY = 20;
    }
    doc.setFillColor(254, 243, 199);
    doc.rect(15, currentY, pageWidth - 30, 18, 'F');
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(8);
    doc.setTextColor(180, 83, 9);
    doc.text('DISCLAIMER NOTICE:', 20, currentY + 6);
    doc.setFont('Helvetica', 'normal');
    doc.text('This AI report summarizes logged wellness metrics for educational assistance only.', 20, currentY + 11);
    doc.text('It does not replace clinical diagnoses, medical checkups, or physician consults.', 20, currentY + 14);

    doc.save(`AuraHealth_Report_${new Date(activeReport.createdAt).toISOString().split('T')[0]}.pdf`);
  };

  if (loading) {
    return (
      <div className="h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Active Report View Column */}
      <div className="lg:col-span-2 space-y-6">
        <GlassCard className="space-y-6">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 border-b border-slate-200/50 dark:border-slate-800/50 pb-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/10 text-primary rounded-xl">
                <IoDocumentTextOutline className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold font-display">AI Health Summary</h3>
                <p className="text-xs text-slate-400 dark:text-slate-500">Custom lifestyle logs evaluation & analysis</p>
              </div>
            </div>

            <button
              onClick={handleGenerateReport}
              disabled={generating}
              className="px-4 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-light transition-all shadow-md shadow-primary/20 flex items-center space-x-1.5 self-start sm:self-center"
            >
              {generating ? (
                <>
                  <LoadingSpinner size="sm" />
                  <span>Analyzing Logs...</span>
                </>
              ) : (
                <>
                  <IoSparklesOutline className="w-4 h-4 animate-pulse" />
                  <span>Generate Report</span>
                </>
              )}
            </button>
          </div>

          {activeReport ? (
            <div className="space-y-6 animate-fade-in">
              {/* Report Metadata Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-slate-50 dark:bg-slate-800/30 p-4 rounded-xl border border-slate-100 dark:border-slate-800/50 text-xs font-sans text-slate-500 dark:text-slate-400">
                <div className="space-y-1">
                  <span>Generated On:</span>
                  <p className="font-bold text-slate-800 dark:text-white font-display">
                    {new Date(activeReport.createdAt).toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="space-y-1">
                  <span>Logs Analyzed:</span>
                  <p className="font-bold text-slate-800 dark:text-white font-display">
                    {activeReport.logsAnalyzed || 0} days of logs
                  </p>
                </div>
                <button
                  onClick={handleDownloadPDF}
                  className="flex items-center justify-center space-x-2 px-4 py-2 bg-secondary/10 hover:bg-secondary text-secondary hover:text-white border border-secondary/20 rounded-xl transition-all font-bold mt-2 sm:mt-0"
                >
                  <IoDownloadOutline className="w-4 h-4" />
                  <span>Download PDF</span>
                </button>
              </div>

              {/* Report Content */}
              <div className="prose prose-slate dark:prose-invert max-w-none">
                <GuidedResponseRenderer text={activeReport.summary} />
              </div>
            </div>
          ) : (
            <div className="h-64 flex flex-col items-center justify-center text-center space-y-4">
              <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400">
                <IoDocumentTextOutline className="w-10 h-10" />
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold font-display">No summary report available</h4>
                <p className="text-xs text-slate-400 dark:text-slate-500 max-w-[280px]">
                  Log sleep, water, and fitness habits in the Tracker, then trigger 'Generate Report' above!
                </p>
              </div>
            </div>
          )}
        </GlassCard>

        {/* Info callout */}
        <div className="p-4 rounded-xl border border-slate-200/40 bg-slate-50 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 flex items-start space-x-3 text-xs leading-relaxed">
          <IoInformationCircleOutline className="w-5 h-5 flex-shrink-0 mt-0.5 text-slate-400" />
          <p>
            The generator reviews logs recorded during the last 14 days. To compile deep wellness advice, please ensure you record habits on the Wellness Tracker page.
          </p>
        </div>
      </div>

      {/* History Side Panel Column */}
      <GlassCard className="space-y-6 h-fit">
        <h3 className="text-base font-bold font-display border-b border-slate-200/50 dark:border-slate-800/50 pb-4 flex items-center space-x-2">
          <IoCalendarClearOutline className="w-5 h-5 text-slate-400" />
          <span>Report Archive</span>
        </h3>

        {reports.length === 0 ? (
          <div className="text-center py-12 text-slate-400 dark:text-slate-500 text-sm font-sans">
            Archive is empty.
          </div>
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
            {reports.map((rep) => (
              <div
                key={rep._id}
                onClick={() => setActiveReport(rep)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left space-y-2 ${
                  activeReport?._id === rep._id
                    ? 'border-secondary bg-secondary/5 dark:bg-secondary/10'
                    : 'border-slate-200/50 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 font-display">
                    Health Trend Analysis
                  </span>
                  <button
                    onClick={(e) => handleDelete(rep._id, e)}
                    className="p-1 text-slate-400 hover:text-rose-500 dark:text-slate-500 transition-colors"
                  >
                    <IoTrashOutline className="w-4 h-4" />
                  </button>
                </div>
                <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-slate-500 font-mono pt-1">
                  <span>{new Date(rep.createdAt).toLocaleDateString()}</span>
                  <span>{rep.logsAnalyzed} log days</span>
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

export default AISummaryPage;
