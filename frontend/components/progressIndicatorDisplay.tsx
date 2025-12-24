'use client';

import React, { useState } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  TooltipContentProps
} from 'recharts';
import { 
  ValueType, 
  NameType 
} from 'recharts/types/component/DefaultTooltipContent';
import { ChevronDown } from 'lucide-react';

interface StudentData {
  name: string;
  score: number;
  color: string;
}

const CustomTooltip = ({ 
  active, 
  payload, 
  label 
}: TooltipContentProps<ValueType, NameType>) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-800 text-white text-xs py-2 px-3 rounded shadow-lg border border-slate-700">
        <p className="font-bold mb-1">{label}</p>
        <p className="font-medium text-indigo-300">Score: {payload[0].value}%</p>
      </div>
    );
  }
  return null;
};

const ProgressIndicatorDisplay = () => {
  const [timeframe, setTimeframe] = useState('This Week');
  const [metric, setMetric] = useState('Quiz Scores');

  const data: StudentData[] = [
    { name: 'Student A', score: 85, color: '#10b981' },
    { name: 'Student B', score: 62, color: '#f59e0b' },
    { name: 'Student C', score: 94, color: '#10b981' },
    { name: 'Student D', score: 78, color: '#3b82f6' },
    { name: 'Student E', score: 45, color: '#ef4444' },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full flex flex-col">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Overall Student Progress</h2>
          <p className="text-sm text-slate-500">Aggregated performance metrics</p>
        </div>
        
        <div className="flex gap-2">
          <div className="relative">
            <select 
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={timeframe}
              onChange={(e) => setTimeframe(e.target.value)}
            >
              <option>This Week</option>
              <option>Last Month</option>
              <option>All Time</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
          </div>

          <div className="relative">
             <select 
              className="appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2 pl-4 pr-10 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={metric}
              onChange={(e) => setMetric(e.target.value)}
            >
              <option>Quiz Scores</option>
              <option>Homework Scores</option>
              <option>Participation Rates</option>
            </select>
            <ChevronDown size={14} className="absolute right-3 top-3 text-slate-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Recharts Display Area */}
      <div className="flex-1 min-h-[500px] w-full">
        <ResponsiveContainer width="100%" height={500}>
          <BarChart
            data={data}
            margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
              dataKey="name" 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#64748b', fontSize: 12, fontWeight: 500 }} 
              dy={10} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: '#94a3b8', fontSize: 12 }} 
              domain={[0, 100]}
            />
            
            <Tooltip 
                content={(props) => <CustomTooltip {...props} />}
                cursor={{ fill: 'transparent' }} 
            />
            
            <Bar dataKey="score" radius={[6, 6, 0, 0]} barSize={50} animationDuration={1000}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ProgressIndicatorDisplay;