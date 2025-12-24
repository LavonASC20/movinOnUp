'use client'; // Required for Next.js App Router interactivity

import React, { useState } from 'react';
import { LayoutDashboard, Users, BarChart, BookOpen, Bell } from 'lucide-react';
import MatchOpportunities from '@/components/matchOpportunities';
import StudentActivity from '@/components/studentActivityComponent';
import ProgressIndicators from '@/components/progressIndicatorDisplay';
import CourseRecommendations from '@/components/courseRecommendations';

// Define the color codes provided (or placeholders)
const theme = {
  primary: 'bg-slate-900',
  secondary: 'text-indigo-600',
  bg: 'bg-slate-50'
};

const TutorHubComponent = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <MatchOpportunities />;
      case 'activity':
        return <StudentActivity />;
      case 'progress':
        return <ProgressIndicators />;
      case 'recommendations':
        return <CourseRecommendations />;
      default:
        return <MatchOpportunities />;
    }
  };

  const navItems = [
    { id: 'dashboard', label: 'Match Opportunities', icon: <LayoutDashboard size={20} /> },
    { id: 'activity', label: 'Student Activity', icon: <Users size={20} /> },
    { id: 'progress', label: 'Overall Progress', icon: <BarChart size={20} /> },
    { id: 'recommendations', label: 'AI Recommendations', icon: <BookOpen size={20} /> },
  ];

  return (
    <div className={`min-h-screen ${theme.bg} font-sans text-slate-900 flex flex-col md:flex-row`}>
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 border-b border-slate-100">
          <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
            Tutor<span className="text-indigo-600">Hub</span>
          </h1>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                activeTab === item.id 
                  ? 'bg-slate-900 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs">
              JD
            </div>
            <div className="text-sm">
              <p className="font-bold text-slate-800">John Doe</p>
              <p className="text-slate-500 text-xs">Senior Tutor</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex justify-between items-center px-8">
          <button className="p-2 text-slate-400 hover:bg-slate-100 rounded-full relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
          </button>
        </header>

        {/* Dynamic Component View */}
        <div className="flex-1 overflow-y-auto p-8">
          <div className="max-w-5xl mx-auto">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default TutorHubComponent;