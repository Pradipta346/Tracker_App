import React from 'react';
import { useStudy } from '../context/StudyContext';
import { CheckCircle2, Circle, Clock, Trash2 } from 'lucide-react';

const RoutineView = () => {
  const { getTodayTasks, updateTaskStatus, deleteTask } = useStudy();
  const tasks = getTodayTasks();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'text-red-400 bg-red-400/10 border-red-400/20';
      case 'Medium': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
      case 'Low': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
      default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed': return <CheckCircle2 className="text-emerald-500" />;
      case 'In Progress': return <Clock className="text-blue-500 animate-pulse" />;
      default: return <Circle className="text-slate-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-100">Today's Routine</h2>
          <p className="text-slate-400 mt-1">Stay on track with your daily goals.</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-blue-400">{tasks.length}</p>
          <p className="text-sm text-slate-400">Total Tasks</p>
        </div>
      </div>

      <div className="space-y-4">
        {tasks.length === 0 ? (
          <div className="glass-panel p-12 text-center border-dashed border-2 border-slate-800">
            <p className="text-slate-400 text-lg">No tasks scheduled for today.</p>
            <p className="text-slate-500 text-sm mt-2">Go to "Add Task" to plan your day!</p>
          </div>
        ) : (
          tasks.map((task) => (
            <div 
              key={task.id} 
              className={`
                glass-panel p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all
                ${task.status === 'Completed' ? 'opacity-60 grayscale-[0.5]' : 'hover:border-slate-700 hover:shadow-lg'}
              `}
            >
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => {
                    const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
                    updateTaskStatus(task.id, newStatus);
                  }}
                  className="p-1 rounded-full hover:bg-slate-800 transition-colors"
                >
                  {getStatusIcon(task.status)}
                </button>
                
                <div>
                  <h3 className={`text-lg font-bold ${task.status === 'Completed' ? 'line-through text-slate-500' : 'text-slate-200'}`}>
                    {task.subject}
                  </h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {task.startTime} - {task.endTime}
                    </span>
                    <span className={`px-2 py-0.5 rounded-full border text-xs font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-auto">
                <select
                  value={task.status}
                  onChange={(e) => updateTaskStatus(task.id, e.target.value)}
                  className="bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:border-blue-500"
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>
                
                <button 
                  onClick={() => deleteTask(task.id)}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors"
                  title="Delete Task"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RoutineView;
