import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  BarChart3,
  BookOpen,
  Calculator,
  Flame,
  Home,
  Layers,
  LayoutList,
  Menu,
  RefreshCw,
  Zap,
  X,
} from 'lucide-react';
import { useState } from 'react';

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/subjects', label: 'Subjects', icon: BookOpen },
    { path: '/syllabus', label: 'Syllabus', icon: LayoutList },
    { path: '/study-logger', label: 'Study Logger', icon: Zap },
    { path: '/revision', label: 'Revisions', icon: RefreshCw },
    { path: '/problems', label: 'Problems', icon: Calculator },
    { path: '/labs', label: 'Labs', icon: Layers },
    { path: '/analytics', label: 'Analytics', icon: BarChart3 },
    { path: '/sgpa', label: 'SGPA', icon: Flame },
    { path: '/weekly-review', label: 'Weekly Review', icon: Flame },
  ];

  return (
    <>
      {/* Mobile menu button */}
      <button
        className="fixed top-4 left-4 md:hidden z-20 p-2 bg-blue-600 text-white rounded-lg"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <div
        className={`fixed md:relative w-64 h-screen bg-gradient-to-b from-slate-900 to-slate-800 dark:from-slate-950 dark:to-slate-900 text-white p-6 transform transition-transform duration-300 z-10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0`}
      >
        <div className="mb-8">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            S3CC
          </h1>
          <p className="text-sm text-gray-400">Command Center</p>
        </div>

        <nav className="space-y-2">
          {menuItems.map(({ path, label, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              onClick={() => setIsOpen(false)}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === path
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-300 hover:bg-slate-700'
              }`}
            >
              <Icon size={18} />
              <span className="text-sm font-medium">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-8 pt-8 border-t border-slate-700">
          <p className="text-xs text-gray-400 px-4 mb-3">TARGET: 10 SGPA</p>
          <div className="px-4 py-3 bg-slate-700 rounded-lg text-center">
            <p className="text-2xl font-bold text-blue-400">10</p>
            <p className="text-xs text-gray-400">Goal SGPA</p>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 md:hidden z-0"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
