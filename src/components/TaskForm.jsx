import React, { useState, useRef } from 'react';
import { useStudy } from '../context/StudyContext';
import { Mic, MicOff, PlusCircle, AlertCircle } from 'lucide-react';

const TaskForm = ({ setCurrentView }) => {
  const { addTask } = useStudy();
  const [formData, setFormData] = useState({
    subject: '',
    startTime: '',
    endTime: '',
    priority: 'Medium',
    date: new Date().toISOString().split('T')[0]
  });
  
  const [isListening, setIsListening] = useState(false);
  const [speechError, setSpeechError] = useState('');

  // Speech Recognition setup
  const recognition = useRef(null);

  if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!recognition.current) {
      recognition.current = new SpeechRecognition();
      recognition.current.continuous = false;
      recognition.current.interimResults = false;
      recognition.current.lang = 'en-US';

      recognition.current.onresult = (event) => {
        const transcript = event.results[0][0].transcript.toLowerCase();
        parseVoiceCommand(transcript);
        setIsListening(false);
      };

      recognition.current.onerror = (event) => {
        console.error('Speech recognition error', event.error);
        setSpeechError(`Microphone error: ${event.error}`);
        setIsListening(false);
      };

      recognition.current.onend = () => {
        setIsListening(false);
      };
    }
  }

  const toggleListen = () => {
    if (!recognition.current) {
      setSpeechError("Voice input is not supported in this browser.");
      return;
    }

    if (isListening) {
      recognition.current.stop();
      setIsListening(false);
    } else {
      setSpeechError('');
      try {
        recognition.current.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  // Simple parser for "Study Java from 6 PM to 7 PM"
  const parseVoiceCommand = (text) => {
    // Example regex for: (study|read) [subject] from [time] to [time]
    // Note: This is a very basic regex. Real-world NLP would be more robust.
    const match = text.match(/(?:study|read|practice)\s+(.+?)\s+(?:from|at)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)\s+(?:to|until)\s+(\d{1,2}(?::\d{2})?\s*(?:am|pm)?)/i);
    
    if (match) {
      const subject = match[1];
      const start = convertTo24Hour(match[2]);
      const end = convertTo24Hour(match[3]);

      setFormData(prev => ({
        ...prev,
        subject: subject.charAt(0).toUpperCase() + subject.slice(1),
        startTime: start,
        endTime: end
      }));
    } else {
      setFormData(prev => ({ ...prev, subject: text }));
      setSpeechError("Could not detect times. Added text as subject.");
    }
  };

  const convertTo24Hour = (timeStr) => {
    const text = timeStr.toLowerCase().replace(/[^0-9ampm:]/g, '');
    let [time, modifier] = text.split(/(am|pm)/);
    
    // Default to PM if neither found and it's small number (just a basic guess)
    if (!modifier) modifier = 'pm'; 
    
    let [hours, minutes] = time.split(':');
    if (!minutes) minutes = '00';
    
    if (hours === '12') hours = '00';
    if (modifier === 'pm') hours = parseInt(hours, 10) + 12;
    
    return `${String(hours).padStart(2, '0')}:${minutes}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addTask(formData);
    setCurrentView('routine'); // Redirect to routine view
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="max-w-2xl mx-auto animate-in fade-in duration-500">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-100">Add Study Task</h2>
        <p className="text-slate-400 mt-1">Plan your next learning session.</p>
      </div>

      <div className="glass-panel p-6 md:p-8 relative overflow-hidden">
        
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

        <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-end gap-4">
            <div className="flex-1 space-y-2">
              <label className="text-sm font-medium text-slate-300">Subject / Topic</label>
              <input 
                type="text" 
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="e.g. React Hooks, Data Structures"
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
              />
            </div>
            
            <button 
              type="button"
              onClick={toggleListen}
              className={`
                h-12 w-12 flex-shrink-0 flex items-center justify-center rounded-xl transition-all
                ${isListening 
                  ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse' 
                  : 'bg-slate-800 text-blue-400 border border-slate-700 hover:bg-slate-700'}
              `}
              title="Voice Input: 'Study Java from 6 PM to 7 PM'"
            >
              {isListening ? <MicOff size={20} /> : <Mic size={20} />}
            </button>
          </div>
          
          {speechError && (
            <div className="flex items-center gap-2 text-amber-400 text-sm bg-amber-400/10 p-3 rounded-lg border border-amber-400/20">
              <AlertCircle size={16} />
              <span>{speechError}</span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Date</label>
              <input 
                type="date" 
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 [color-scheme:dark]"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Priority</label>
              <select 
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 [&>option]:bg-slate-900"
              >
                <option value="Low">Low</option>
                <option value="Medium">Medium</option>
                <option value="High">High</option>
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">Start Time</label>
              <input 
                type="time" 
                name="startTime"
                value={formData.startTime}
                onChange={handleChange}
                required
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 [color-scheme:dark]"
              />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-300">End Time</label>
              <input 
                type="time" 
                name="endTime"
                value={formData.endTime}
                onChange={handleChange}
                required
                className="w-full bg-slate-950/50 border border-slate-700 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 [color-scheme:dark]"
              />
            </div>
          </div>

          <div className="pt-4">
            <button 
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-6 py-3.5 rounded-xl font-bold transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            >
              <PlusCircle size={20} />
              Add Study Session
            </button>
          </div>
          
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
