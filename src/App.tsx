import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Moon, Sun } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import SubjectTracker from './pages/SubjectTracker';
import SyllabusManagement from './pages/SyllabusManagement';
import StudyLogger from './pages/StudyLogger';
import RevisionSystem from './pages/RevisionSystem';
import ProblemSolver from './pages/ProblemSolver';
import LabTracker from './pages/LabTracker';
import Analytics from './pages/Analytics';
import SGPAPlanner from './pages/SGPAPlanner';
import WeeklyReview from './pages/WeeklyReview';
import './index.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode');
    return saved ? JSON.parse(saved) : false;
  });

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className={`flex h-screen bg-gray-50 ${darkMode ? 'dark' : ''}`}>
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <div className="sticky top-0 right-0 z-10 flex justify-end p-4 bg-white dark:bg-slate-800 border-b border-gray-200 dark:border-slate-700">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
              title={darkMode ? 'Light mode' : 'Dark mode'}
            >
              {darkMode ? (
                <Sun size={20} className="text-yellow-500" />
              ) : (
                <Moon size={20} className="text-slate-600" />
              )}
            </button>
          </div>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/subjects" element={<SubjectTracker />} />
            <Route path="/syllabus" element={<SyllabusManagement />} />
            <Route path="/study-logger" element={<StudyLogger />} />
            <Route path="/revision" element={<RevisionSystem />} />
            <Route path="/problems" element={<ProblemSolver />} />
            <Route path="/labs" element={<LabTracker />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/sgpa" element={<SGPAPlanner />} />
            <Route path="/weekly-review" element={<WeeklyReview />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
