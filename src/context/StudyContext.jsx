import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { format } from 'date-fns';

const StudyContext = createContext();

export const useStudy = () => useContext(StudyContext);

// Initial sample data for demonstration
const SAMPLE_TASKS = [
  {
    id: uuidv4(),
    subject: 'React Fundamentals',
    startTime: '09:00',
    endTime: '11:00',
    priority: 'High',
    status: 'Completed',
    date: format(new Date(), 'yyyy-MM-dd')
  },
  {
    id: uuidv4(),
    subject: 'Tailwind CSS Styling',
    startTime: '13:00',
    endTime: '14:30',
    priority: 'Medium',
    status: 'In Progress',
    date: format(new Date(), 'yyyy-MM-dd')
  },
  {
    id: uuidv4(),
    subject: 'Algorithms Practice',
    startTime: '16:00',
    endTime: '18:00',
    priority: 'High',
    status: 'Pending',
    date: format(new Date(), 'yyyy-MM-dd')
  }
];

export const StudyProvider = ({ children }) => {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('studyflow_tasks');
    if (savedTasks) {
      try {
        return JSON.parse(savedTasks);
      } catch (e) {
        console.error("Error parsing tasks", e);
        return SAMPLE_TASKS;
      }
    }
    return SAMPLE_TASKS;
  });

  const [quote, setQuote] = useState('');

  const quotes = [
    "The secret of getting ahead is getting started. - Mark Twain",
    "It always seems impossible until it's done. - Nelson Mandela",
    "Don't watch the clock; do what it does. Keep going. - Sam Levenson",
    "Success is the sum of small efforts, repeated day in and day out. - Robert Collier",
    "The future depends on what you do today. - Mahatma Gandhi"
  ];

  useEffect(() => {
    localStorage.setItem('studyflow_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    refreshQuote();
  }, []);

  const refreshQuote = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randomIndex]);
  };

  const addTask = (taskDetails) => {
    const newTask = {
      id: uuidv4(),
      ...taskDetails,
      status: 'Pending',
      date: taskDetails.date || format(new Date(), 'yyyy-MM-dd')
    };
    setTasks(prev => [...prev, newTask]);
  };

  const updateTaskStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    ));
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  const getTodayTasks = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    return tasks.filter(task => task.date === today).sort((a, b) => a.startTime.localeCompare(b.startTime));
  };

  return (
    <StudyContext.Provider value={{
      tasks,
      addTask,
      updateTaskStatus,
      deleteTask,
      getTodayTasks,
      quote,
      refreshQuote
    }}>
      {children}
    </StudyContext.Provider>
  );
};
