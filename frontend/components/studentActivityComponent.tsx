import React from 'react';
import { Clock, FileText, Bot, User } from 'lucide-react';

const StudentActivity = () => {
  // Mock Data but hydrate from database later
  const activityData = [
    {
      course: "Algebra II",
      students: [
        { 
          name: "Alex Johnson", 
          aiTime: "45 mins", 
          hwStatus: "Submitted", 
          aiContent: ["Generated practice quiz on Quadratics", "Explained slope formula"] 
        },
        { 
          name: "Sam Smith", 
          aiTime: "12 mins", 
          hwStatus: "Pending", 
          aiContent: ["Asked for definitions of polynomials"] 
        }
      ]
    },
    {
      course: "World History",
      students: [
        { 
          name: "Jordan Lee", 
          aiTime: "1hr 20m", 
          hwStatus: "Submitted", 
          aiContent: ["Essay outline generation: Industrial Revolution"] 
        }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-slate-800 mb-6">Recent Student Activity</h2>
      
      {activityData.map((course, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-slate-50 px-6 py-3 border-b border-slate-200">
            <h3 className="font-semibold text-slate-700">{course.course}</h3>
          </div>
          
          <div className="p-6 space-y-6">
            {course.students.map((student, sIdx) => (
              <div key={sIdx} className="flex flex-col md:flex-row gap-6 pb-6 border-b border-slate-100 last:border-0 last:pb-0">
                {/* Student Profile & Quick Stats */}
                <div className="w-full md:w-1/3 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                      {student.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-slate-900">{student.name}</p>
                      <p className={`text-xs ${student.hwStatus === 'Submitted' ? 'text-green-600' : 'text-amber-600'}`}>
                        HW: {student.hwStatus}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 p-2 rounded-md">
                    <Bot size={16} />
                    <span>AI Usage this week: <span className="font-semibold text-slate-700">{student.aiTime}</span></span>
                  </div>
                </div>

                {/* Log Data */}
                <div className="w-full md:w-2/3">
                   <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">AI Generation Log</h4>
                   <ul className="space-y-2">
                     {student.aiContent.map((log, lIdx) => (
                       <li key={lIdx} className="text-sm text-slate-600 flex items-start gap-2">
                         <FileText size={16} className="mt-0.5 text-indigo-400 shrink-0" />
                         {log}
                       </li>
                     ))}
                   </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StudentActivity;