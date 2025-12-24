"use client"

import type { JSX } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

export const ProgressIndicatorChart = (): JSX.Element => {
  const progressData = [
    { week: "Week 1", assignmentCompletion: 85, quizScore: 78, participation: 90 },
    { week: "Week 2", assignmentCompletion: 88, quizScore: 82, participation: 85 },
    { week: "Week 3", assignmentCompletion: 92, quizScore: 88, participation: 92 },
    { week: "Week 4", assignmentCompletion: 95, quizScore: 91, participation: 95 },
  ]

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">📊 Progress Indicators (Last Month)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={progressData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="week" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Bar dataKey="assignmentCompletion" fill="#3b82f6" name="Assignment Completion %" />
          <Bar dataKey="quizScore" fill="#10b981" name="Quiz Score %" />
          <Bar dataKey="participation" fill="#f59e0b" name="Participation %" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
