import React from 'react';
import { Link } from 'react-router-dom';
import useAuth from '../hooks/useAuth';
import { 
  IoPulseOutline, 
  IoShieldCheckmarkOutline, 
  IoStatsChartOutline, 
  IoDocumentTextOutline,
  IoCheckmarkCircle,
  IoArrowForward
} from 'react-icons/io5';

const LandingPage = () => {
  const { user } = useAuth();

  const features = [
    {
      title: 'AI Symptom Assistant',
      desc: 'Understand symptoms with guided educational responses driven by advanced LLMs.',
      icon: IoPulseOutline,
      color: 'bg-primary/10 text-primary dark:bg-primary/20',
    },
    {
      title: 'Habit & Wellness Tracker',
      desc: 'Log and analyze sleep patterns, water intake, daily exercise, and mood trends over time.',
      icon: IoStatsChartOutline,
      color: 'bg-secondary/10 text-secondary dark:bg-secondary/20',
    },
    {
      title: 'Secure Health Records',
      desc: 'Keep height, weight, blood group, allergies, and personal medical logs stored securely.',
      icon: IoShieldCheckmarkOutline,
      color: 'bg-emerald-500/10 text-emerald-500 dark:bg-emerald-500/20',
    },
    {
      title: 'AI Health Summaries',
      desc: 'Compile logs into readable lifestyle guidance reports and download as offline PDFs.',
      icon: IoDocumentTextOutline,
      color: 'bg-accent/10 text-accent dark:bg-accent/20',
    },
  ];

  return (
    <div className="relative overflow-hidden min-h-screen">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-primary/20 dark:bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-accent/20 dark:bg-accent/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '4s' }}></div>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-20 pb-16 text-center space-y-8 relative z-10">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass border border-slate-200/60 dark:border-slate-800/40 text-xs font-semibold tracking-wide text-primary dark:text-primary-light">
          <span>✨ Smart Wellness. Guided by AI.</span>
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold font-display leading-tight tracking-tight max-w-4xl mx-auto">
          Your Intelligent <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">Digital Health</span> Companion
        </h1>

        <p className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 max-w-2xl mx-auto font-sans leading-relaxed">
          AuraHealth combines personal health record keeping with secure AI guidance to empower you to track habits, understand symptoms, and build healthier routines daily.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to={user ? "/dashboard" : "/register"}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-primary text-white font-bold hover:bg-primary-light hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/30 flex items-center justify-center space-x-2"
          >
            <span>Get Started Free</span>
            <IoArrowForward className="w-5 h-5" />
          </Link>
          <a
            href="#features"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 font-bold transition-all text-center"
          >
            Explore Features
          </a>
        </div>

        {/* Hero Image / UI Mockup */}
        <div className="pt-16 max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-3 border border-white/40 dark:border-white/5 shadow-2xl">
            <div className="bg-slate-950 rounded-2xl aspect-[16/9] flex items-center justify-center relative overflow-hidden group border border-slate-800">
              {/* Styled Mock Dashboard content */}
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900 to-slate-950 flex flex-col p-8 text-left space-y-6">
                {/* Mock header */}
                <div className="flex justify-between items-center border-b border-slate-800 pb-4">
                  <div className="flex items-center space-x-2">
                    <span className="w-3 h-3 bg-rose-500 rounded-full"></span>
                    <span className="w-3 h-3 bg-amber-500 rounded-full"></span>
                    <span className="w-3 h-3 bg-emerald-500 rounded-full"></span>
                    <span className="text-xs text-slate-500 font-medium pl-2">AuraHealth Patient Hub</span>
                  </div>
                  <span className="text-xs text-slate-500 font-mono">2026-06-25 14:52</span>
                </div>
                {/* Mock body columns */}
                <div className="grid grid-cols-3 gap-6 flex-grow">
                  <div className="col-span-2 space-y-6">
                    {/* Mock Symptom AI response */}
                    <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-5 space-y-3">
                      <div className="flex items-center space-x-2 text-primary-light">
                        <IoPulseOutline className="w-5 h-5 animate-pulse" />
                        <span className="text-sm font-semibold">AI Symptom Assistant Response</span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        "Your logged symptoms (headache, slight fever) suggest mild fatigue or viral onset. Ensure you log sufficient hydration, aim for at least 8 hours of sleep, and consult a qualified medical professional if conditions persist."
                      </p>
                    </div>
                    {/* Mock wellness logs */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-4 text-center space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-500">Sleep</span>
                        <p className="text-xl font-bold text-white">7.8 <span className="text-xs text-slate-500">hrs</span></p>
                      </div>
                      <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-4 text-center space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-500">Hydration</span>
                        <p className="text-xl font-bold text-white">2,400 <span className="text-xs text-slate-500">ml</span></p>
                      </div>
                      <div className="bg-slate-900/50 border border-slate-800/80 rounded-xl p-4 text-center space-y-1">
                        <span className="text-[10px] uppercase font-bold text-slate-500">Fitness</span>
                        <p className="text-xl font-bold text-white">45 <span className="text-xs text-slate-500">mins</span></p>
                      </div>
                    </div>
                  </div>
                  {/* Mock health stats card */}
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 border border-slate-800 rounded-xl p-5 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-bold text-primary-light uppercase tracking-wider block">Wellness Score</span>
                      <span className="text-5xl font-extrabold text-white mt-2 block">84<span className="text-lg text-slate-400">/100</span></span>
                    </div>
                    <div className="text-[10px] text-slate-500 font-sans border-t border-slate-800/80 pt-3">
                      Your habits show positive improvement in hydration (+12%) and mood consistency this week.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid Section */}
      <section id="features" className="max-w-7xl mx-auto px-6 py-24 relative z-10 border-t border-slate-200/20 dark:border-slate-800/20">
        <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold font-display">
            A Complete Suite for Wellness Tracking
          </h2>
          <p className="text-slate-500 dark:text-slate-400 font-sans">
            AuraHealth brings everything together — logs, secure storage, and educational AI analysis — inside one clean interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <div
                key={index}
                className="glass rounded-2xl p-6 border border-slate-200/50 dark:border-slate-800/50 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col space-y-4"
              >
                <div className={`p-3 rounded-xl w-fit ${feat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold font-display">{feat.title}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-sans">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Notice & Ethics Callout */}
      <section className="max-w-4xl mx-auto px-6 pb-24 relative z-10">
        <div className="glass rounded-2xl p-8 border border-amber-200/30 dark:border-amber-900/20 bg-amber-500/5 dark:bg-amber-500/2 flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
          <div className="p-3 bg-amber-500/10 dark:bg-amber-500/20 rounded-xl text-amber-500 flex-shrink-0">
            <IoPulseOutline className="w-6 h-6" />
          </div>
          <div className="space-y-2">
            <h4 className="font-bold text-slate-800 dark:text-amber-300 font-display">Important Wellness Notice</h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-sans leading-relaxed">
              AuraHealth is designed for educational and assistance purposes only. It is <strong>NOT</strong> a medical tool and cannot diagnose illness, prescribe treatment, or replace visits to primary care doctors. Always contact professional emergency services if you experience severe symptoms.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
