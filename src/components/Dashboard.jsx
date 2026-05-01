import React from 'react';
import { useStudy } from '../context/StudyContext';
import { CheckCircle2, Clock, Flame, BookOpen, RefreshCw } from 'lucide-react';

const DashboardCard = ({ title, value, icon: Icon, gradient }) => (
  <div className="glass-panel p-6 flex items-start justify-between group hover:border-slate-700 transition-colors">
    <div>
      <p className="text-slate-400 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-3xl font-bold text-slate-100">{value}</h3>
    </div>
    <div className={`p-3 rounded-xl bg-gradient-to-br ${gradient} shadow-lg group-hover:scale-110 transition-transform`}>
      <Icon size={24} className="text-white" />
    </div>
  </div>
);

const Dashboard = ({ setCurrentView }) => {
  const { tasks, getTodayTasks, quote, refreshQuote } = useStudy();
  
  const todayTasks = getTodayTasks();
  const completedToday = todayTasks.filter(t => t.status === 'Completed').length;
  const pendingToday = todayTasks.length - completedToday;
  
  // Calculate total hours
  const calculateHours = (tasksList) => {
    let totalMins = 0;
    tasksList.forEach(t => {
      if(t.status === 'Completed') {
        const [startH, startM] = t.startTime.split(':').map(Number);
        const [endH, endM] = t.endTime.split(':').map(Number);
        const start = new Date().setHours(startH, startM);
        const end = new Date().setHours(endH, endM);
        let diff = (end - start) / 60000;
        if (diff < 0) diff += 24 * 60; // handle overnight
        totalMins += diff;
      }
    });
    return (totalMins / 60).toFixed(1);
  };
  
  const totalHours = calculateHours(tasks);

  // Simple streak logic (mock based on completed tasks)
  const streak = tasks.some(t => t.status === 'Completed') ? 5 : 0; // Mock 5 days

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-100">Welcome Back! 👋</h2>
          <p className="text-slate-400 mt-1">Here's an overview of your study progress.</p>
        </div>
        <button 
          onClick={() => setCurrentView('addTask')}
          className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-[0_0_15px_rgba(37,99,235,0.4)]"
        >
          + New Study Task
        </button>
      </div>

      {/* Quote Section */}
      <div className="glass-panel p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>
        <div className="relative z-10 flex items-start gap-4">
          <div className="hidden sm:block mt-1">
            <span className="text-4xl font-serif text-blue-400 opacity-50">"</span>
          </div>
          <div className="flex-1">
            <p className="text-lg md:text-xl font-medium italic text-slate-200 leading-relaxed mb-2">
              {quote.split('-')[0]}
            </p>
            <p className="text-blue-400 font-medium">— {quote.split('-')[1]}</p>
          </div>
          <button 
            onClick={refreshQuote}
            className="p-2 text-slate-400 hover:text-white bg-slate-800/50 hover:bg-slate-700 rounded-lg transition-colors"
            title="New Quote"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard 
          title="Today's Tasks" 
          value={todayTasks.length} 
          icon={BookOpen}
          gradient="from-indigo-500 to-blue-600"
        />
        <DashboardCard 
          title="Completed Today" 
          value={completedToday} 
          icon={CheckCircle2}
          gradient="from-emerald-400 to-emerald-600"
        />
        <DashboardCard 
          title="Total Study Hours" 
          value={totalHours} 
          icon={Clock}
          gradient="from-purple-500 to-indigo-600"
        />
        <DashboardCard 
          title="Current Streak" 
          value={`${streak} Days`} 
          icon={Flame}
          gradient="from-orange-400 to-red-500"
        />
      </div>

      {/* Quick Access or Mini Routine View */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-slate-200">Pending Tasks</h3>
          <button 
            onClick={() => setCurrentView('routine')}
            className="text-blue-400 hover:text-blue-300 text-sm font-medium"
          >
            View All Routine →
          </button>
        </div>
        
        <div className="space-y-3">
          {todayTasks.filter(t => t.status !== 'Completed').length === 0 ? (
            <div className="glass-panel p-8 text-center border-dashed border-2 border-slate-800">
              <CheckCircle2 size={40} className="mx-auto mb-3 text-emerald-500/50" />
              <p className="text-slate-400">All caught up for today! Great job.</p>
            </div>
          ) : (
            todayTasks.filter(t => t.status !== 'Completed').slice(0, 3).map(task => (
              <div key={task.id} className="glass-panel p-4 flex items-center justify-between">
                <div>
                  <h4 className="font-medium text-slate-200">{task.subject}</h4>
                  <p className="text-sm text-slate-400 mt-1">{task.startTime} - {task.endTime}</p>
                </div>
                <div className="px-3 py-1 rounded-full text-xs font-medium bg-slate-800 text-slate-300 border border-slate-700">
                  {task.status}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
};

export default Dashboard;
