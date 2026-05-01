import React, { useState } from 'react';
import { useStudy } from '../context/StudyContext';
import { 
  format, 
  addMonths, 
  subMonths, 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  isSameMonth, 
  isSameDay, 
  addDays, 
  parseISO 
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarView = () => {
  const { tasks } = useStudy();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const renderHeader = () => (
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-slate-100">
        {format(currentMonth, 'MMMM yyyy')}
      </h2>
      <div className="flex gap-2">
        <button onClick={prevMonth} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
          <ChevronLeft size={20} />
        </button>
        <button onClick={nextMonth} className="p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors">
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const dateFormat = "EEE";
    let startDate = startOfWeek(currentMonth);

    for (let i = 0; i < 7; i++) {
      days.push(
        <div key={i} className="text-center font-semibold text-sm text-slate-400 py-3">
          {format(addDays(startDate, i), dateFormat)}
        </div>
      );
    }
    return <div className="grid grid-cols-7 border-b border-slate-800">{days}</div>;
  };

  const renderCells = () => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart);
    const endDate = endOfWeek(monthEnd);

    const rows = [];
    let days = [];
    let day = startDate;
    let formattedDate = "";

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        formattedDate = format(day, 'd');
        const cloneDay = day;
        
        // Find tasks for this day
        const dayTasks = tasks.filter(t => t.date === format(cloneDay, 'yyyy-MM-dd'));

        days.push(
          <div 
            key={day} 
            className={`
              min-h-[100px] p-2 border-r border-b border-slate-800/50 transition-colors
              ${!isSameMonth(day, monthStart) ? "bg-slate-900/30 text-slate-600" : "bg-slate-900/60 text-slate-300 hover:bg-slate-800"}
              ${isSameDay(day, new Date()) ? "ring-2 ring-inset ring-blue-500/50 bg-blue-500/5" : ""}
            `}
          >
            <span className={`text-sm font-medium ${isSameDay(day, new Date()) ? "text-blue-400" : ""}`}>
              {formattedDate}
            </span>
            <div className="mt-2 space-y-1 max-h-[70px] overflow-y-auto no-scrollbar">
              {dayTasks.map(task => (
                <div 
                  key={task.id} 
                  className={`text-xs px-2 py-1 rounded-md truncate
                    ${task.status === 'Completed' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-blue-500/10 text-blue-400'}
                  `}
                  title={task.subject}
                >
                  {task.startTime} - {task.subject}
                </div>
              ))}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <div className="grid grid-cols-7" key={day}>
          {days}
        </div>
      );
      days = [];
    }
    return <div className="border-l border-t border-slate-800/50 rounded-bl-xl rounded-br-xl overflow-hidden">{rows}</div>;
  };

  return (
    <div className="animate-in fade-in duration-500 max-w-5xl mx-auto">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-100">Calendar</h2>
        <p className="text-slate-400 mt-1">Overview of your scheduled study sessions.</p>
      </div>

      <div className="glass-panel p-6">
        {renderHeader()}
        {renderDays()}
        {renderCells()}
      </div>
    </div>
  );
};

export default CalendarView;
