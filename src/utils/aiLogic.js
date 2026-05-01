// Utility to generate dynamic insights based on user's study data

export const generateAiInsights = (tasks) => {
  if (!tasks || tasks.length === 0) {
    return {
      tip: "Welcome to StudyFlow AI! Start adding tasks to receive personalized insights.",
      weakSubject: "None yet",
      bestTime: "Anytime"
    };
  }

  // Calculate weak subjects (subjects with the most 'Pending' or 'Missed' past tasks, here we use Pending)
  const subjectStats = {};
  
  tasks.forEach(task => {
    if (!subjectStats[task.subject]) {
      subjectStats[task.subject] = { total: 0, completed: 0, pending: 0 };
    }
    subjectStats[task.subject].total++;
    if (task.status === 'Completed') {
      subjectStats[task.subject].completed++;
    } else {
      subjectStats[task.subject].pending++;
    }
  });

  let weakSubject = "None";
  let maxPending = -1;

  for (const [subject, stats] of Object.entries(subjectStats)) {
    if (stats.pending > maxPending) {
      maxPending = stats.pending;
      weakSubject = subject;
    }
  }
  
  // Calculate best study time based on completed tasks
  const hourlyCompletion = {};
  tasks.filter(t => t.status === 'Completed').forEach(task => {
    const hour = parseInt(task.startTime.split(':')[0], 10);
    hourlyCompletion[hour] = (hourlyCompletion[hour] || 0) + 1;
  });

  let bestHour = -1;
  let maxCompletions = -1;

  for (const [hour, count] of Object.entries(hourlyCompletion)) {
    if (count > maxCompletions) {
      maxCompletions = count;
      bestHour = parseInt(hour, 10);
    }
  }

  const formatHour = (h) => {
    if (h === -1) return "Anytime";
    const ampm = h >= 12 ? 'PM' : 'AM';
    const hr = h % 12 || 12;
    return `${hr} ${ampm}`;
  };

  const bestTimeStr = formatHour(bestHour);

  // Generate a dynamic tip
  let tip = "";
  if (maxPending > 0) {
    tip = `It looks like you've been struggling to complete "${weakSubject}". Try breaking it down into smaller, 25-minute Pomodoro sessions.`;
  } else if (bestHour !== -1) {
    tip = `You're most productive around ${bestTimeStr}. Try scheduling your most difficult subjects during this time!`;
  } else {
    tip = "You're off to a good start. Keep your momentum going and stay consistent!";
  }

  return {
    tip,
    weakSubject: maxPending > 0 ? weakSubject : "You're doing great across all subjects!",
    bestTime: bestTimeStr
  };
};
