import React, { useState, useEffect } from 'react';
import { StudyProvider, useStudy } from './context/StudyContext';
import { checkAndTriggerReminders, requestNotificationPermission } from './utils/notifications';

import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import TaskForm from './components/TaskForm';
import RoutineView from './components/RoutineView';
import ProgressView from './components/ProgressView';
import CalendarView from './components/CalendarView';
import AiSuggestions from './components/AiSuggestions';

// Wrapper to access context for notifications
const AppContent = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const { tasks } = useStudy();

  useEffect(() => {
    // Ask for notification permission on mount
    requestNotificationPermission();

    // Set up interval to check reminders every minute
    const interval = setInterval(() => {
      checkAndTriggerReminders(tasks);
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard setCurrentView={setCurrentView} />;
      case 'addTask': return <TaskForm setCurrentView={setCurrentView} />;
      case 'routine': return <RoutineView />;
      case 'progress': return <ProgressView />;
      case 'calendar': return <CalendarView />;
      case 'ai': return <AiSuggestions />;
      default: return <Dashboard setCurrentView={setCurrentView} />;
    }
  };

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView}>
      {renderView()}
    </Layout>
  );
};

const App = () => {
  return (
    <StudyProvider>
      <AppContent />
    </StudyProvider>
  );
};

export default App;
