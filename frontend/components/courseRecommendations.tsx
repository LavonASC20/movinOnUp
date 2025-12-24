import React, { useState } from 'react';
import { Sparkles, Book, Download, Check, ChevronRight } from 'lucide-react';

const CourseRecommendations = () => {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  // pull data from database later 
  const courses = [
    { id: 'c1', name: 'Algebra II' },
    { id: 'c2', name: 'World History' },
    { id: 'c3', name: 'Physics 101' },
  ];

  const recommendations = [
    {
      title: "Review Polynomial Factoring",
      reason: "Class average dropped 15% on last week's quadratic quiz.",
      type: "Review"
    },
    {
      title: "Introduce Imaginary Numbers",
      reason: "Based on the curriculum timeline, this is the next logical step.",
      type: "New Concept"
    }
  ];

  return (
    <>
    <h1 className="text-lg font-bold uppercase tracking-wider mb-4">AI Teaching Recommendations</h1>
    <div className="flex flex-col lg:flex-row h-full gap-6">
      {/* Sidebar Selection */}
      <div className="w-full lg:w-1/4 bg-white rounded-xl shadow-sm border border-slate-200 p-4">
        <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Select Course</h3>
        <div className="space-y-2">
          {courses.map(c => (
            <button
              key={c.id}
              onClick={() => setSelectedCourse(c.id)}
              className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors flex justify-between items-center ${
                selectedCourse === c.id 
                ? 'bg-slate-900 text-white' 
                : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {c.name}
              {selectedCourse === c.id && <ChevronRight size={16} />}
            </button>
          ))}
        </div>
      </div>

      {/* Main Action Area */}
      <div className="flex-1">
        {!selectedCourse ? (
          <div className="h-full flex flex-col items-center justify-center bg-slate-50 rounded-xl border border-dashed border-slate-300 min-h-[400px]">
            <Sparkles size={48} className="text-slate-300 mb-4" />
            <p className="text-slate-500 font-medium">Select a course to view AI recommendations</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-indigo-600 rounded-xl p-6 text-white shadow-lg">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Sparkles className="text-yellow-300" />
                AI Recommendations
              </h2>
              <p className="text-indigo-100 mt-1">Based on recent progress markers and lesson recaps.</p>
            </div>

            <div className="grid gap-6">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-5">
                    <Sparkles size={100} />
                  </div>
                  
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="bg-indigo-100 text-indigo-700 text-xs font-bold px-2 py-1 rounded-full uppercase">
                        {rec.type}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-slate-800 mb-2">{rec.title}</h3>
                    <p className="text-slate-600 mb-6">Reason: {rec.reason}</p>

                    <div className="flex flex-wrap gap-3">
                      <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                        <Book size={16} />
                        Generate Lesson Plan
                      </button>
                      <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">
                        <Download size={16} />
                        Download Homework & Solutions
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    </>
  );
};

export default CourseRecommendations;