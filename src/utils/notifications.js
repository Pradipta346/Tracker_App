// Utility to handle browser notifications

export const requestNotificationPermission = async () => {
  if (!('Notification' in window)) {
    console.log('This browser does not support desktop notification');
    return false;
  }
  
  if (Notification.permission === 'granted') {
    return true;
  }
  
  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }
  
  return false;
};

export const sendNotification = (title, body) => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      body,
      icon: '/vite.svg', // Default icon
    });
  }
};

// This function checks tasks and triggers reminders 5 mins before start time
export const checkAndTriggerReminders = (tasks) => {
  if (Notification.permission !== 'granted') return;
  
  const now = new Date();
  const currentTimeStr = now.toTimeString().substring(0, 5); // HH:MM
  const today = now.toISOString().split('T')[0];
  
  tasks.forEach(task => {
    if (task.date === today && task.status === 'Pending') {
      // Calculate 5 mins before start time
      const [startHour, startMin] = task.startTime.split(':').map(Number);
      const startTimeDate = new Date();
      startTimeDate.setHours(startHour, startMin, 0, 0);
      
      const diffMs = startTimeDate - now;
      const diffMins = Math.floor(diffMs / 60000);
      
      // Notify if it's exactly 5 minutes before or if it's missed
      if (diffMins === 5) {
        sendNotification(
          "Upcoming Study Session", 
          `"${task.subject}" starts in 5 minutes! Get ready.`
        );
      } else if (diffMins < 0 && diffMins > -10 && task.status === 'Pending') {
        // Task has started but is still pending (within 10 mins of start time)
        // Ensure we don't spam, maybe track notified state in localStorage in a real app
        // For simplicity, we just check diff
      }
    }
  });
};
