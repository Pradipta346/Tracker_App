import React, { useMemo } from 'react';
import { useStudy } from '../context/StudyContext';
import { generateAiInsights } from '../utils/aiLogic';
import { Lightbulb, Target, Clock, Zap } from 'lucide-react';

const AiSuggestions = () => {
  const { tasks } = useStudy();
  
  const insights = useMemo(() => generateAiInsights(tasks), [tasks]);

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-100 flex items-center gap-3">
          AI Suggestions
          <span className="bg-blue-500/20 text-blue-400 text-xs px-2 py-1 rounded-full border border-blue-500/30 uppercase tracking-widest font-semibold">Beta</span>
        </h2>
        <p className="text-slate-400 mt-1">Personalized insights to optimize your learning.</p>
      </div>

      {/* Main Insight Card */}
      <div className="glass-panel p-8 relative overflow-hidden mb-8 border-t-4 border-blue-500 shadow-[0_10px_40px_-10px_rgba(59,130,246,0.3)]">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row gap-6 items-start">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg flex-shrink-0">
            <Lightbulb size={32} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-100 mb-2">Daily Recommendation</h3>
            <p className="text-lg text-slate-300 leading-relaxed">
              {insights.tip}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Weak Subject */}
        <div className="glass-panel p-6 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-red-500/20 text-red-400">
              <Target size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-200">Focus Area</h3>
          </div>
          <p className="text-slate-400 mb-2">Based on your missed or pending tasks, you should dedicate more time to:</p>
          <div className="text-2xl font-bold text-red-400">{insights.weakSubject}</div>
        </div>

        {/* Best Time */}
        <div className="glass-panel p-6 hover:border-slate-700 transition-colors">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Clock size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-200">Optimal Study Time</h3>
          </div>
          <p className="text-slate-400 mb-2">You complete the most tasks when you start your sessions around:</p>
          <div className="text-2xl font-bold text-emerald-400">{insights.bestTime}</div>
        </div>
        
        {/* Study Strategy */}
        <div className="glass-panel p-6 md:col-span-2 border border-slate-800 bg-slate-900/50">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-slate-200">Suggested Strategy</h3>
          </div>
          <ul className="space-y-3 text-slate-300">
            <li className="flex items-start gap-2">
              <span className="text-blue-400 mt-1">•</span>
              <span><strong>The Feynman Technique:</strong> Try explaining what you learned in {insights.weakSubject !== 'None yet' ? insights.weakSubject : 'your hardest subject'} in simple terms. If you get stuck, that's where you need to study more.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400 mt-1">•</span>
              <span><strong>Spaced Repetition:</strong> Review your notes from yesterday, 3 days ago, and a week ago to commit them to long-term memory.</span>
            </li>
          </ul>
        </div>

      </div>
    </div>
  );
};

export default AiSuggestions;
