import React from 'react';
import { DollarSign, Calendar, BookOpen } from 'lucide-react';

const MatchOpportunities = () => {
  // Mock Data here, but hydrate from database later on
  // in THIS file, since the data is hydrated from here, use suspense tags
  const opportunities = [
    { id: 1, course: 'Adv Calculus', wage: '$45/hr', schedule: 'Mon/Wed 4pm', status: 'Open' },
    { id: 2, course: 'Intro to Physics', wage: '$40/hr', schedule: 'Tue/Thu 6pm', status: 'Pending' },
    { id: 3, course: 'English Lit 101', wage: '$35/hr', schedule: 'Flexible', status: 'Open' },
    { id: 4, course: 'Chemistry Lab', wage: '$50/hr', schedule: 'Fri 3pm', status: 'Open' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center">
        <h2 className="text-xl font-bold text-slate-800">Match Opportunities</h2>
        <span className="text-sm text-slate-500">{opportunities.length} available</span>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-slate-600">
          <thead className="bg-slate-50 text-slate-800 font-semibold uppercase text-xs tracking-wider">
            <tr>
              <th className="px-6 py-4">Course</th>
              <th className="px-6 py-4">Wage</th>
              <th className="px-6 py-4">Preferred Schedule</th>
              <th className="px-6 py-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {opportunities.map((opp) => (
              <tr key={opp.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 flex items-center gap-3">
                  <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
                    <BookOpen size={16} />
                  </div>
                  <span className="font-medium text-slate-900">{opp.course}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <DollarSign size={14} className="text-green-600" />
                    <span>{opp.wage}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-1">
                    <Calendar size={14} className="text-slate-400" />
                    <span>{opp.schedule}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-md text-xs font-medium transition-all">
                    Apply
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MatchOpportunities;