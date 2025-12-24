"use client";

import type { JSX } from "react";

export const PendingAssignmentsCard = (): JSX.Element => {
  const pendingAssignments = [
    { id: 1, title: "Chapter 5 Problem Set", course: "Mathematics 101", dueDate: "Tomorrow" },
    { id: 2, title: "Lab Report", course: "Physics 201", dueDate: "Wed, Dec 15" },
    { id: 3, title: "Essay on Bonding", course: "Chemistry 101", dueDate: "Fri, Dec 17" },
  ]

  return (
    <div className="p-5 bg-white rounded-lg shadow-md h-60 flex flex-col">
      <h3 className="text-lg font-semibold mb-3">📝 Pending Assignments</h3>
      <div className="space-y-2 flex-1 overflow-y-auto">
        {pendingAssignments.map((assignment) => (
          <div key={assignment.id} className="pb-2 border-b border-gray-200 last:border-b-0">
            <p className="text-sm font-medium text-gray-900">{assignment.title}</p>
            <p className="text-xs text-gray-600">{assignment.course}</p>
            <p className="text-xs text-red-600 font-medium">Due: {assignment.dueDate}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
