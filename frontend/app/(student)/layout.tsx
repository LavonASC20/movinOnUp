import React from 'react';
import { StudentHeader } from '@/components/StudentHeader';
import { StudentSidebar } from '@/components/StudentSidebar';

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 1. Tutor Sidebar */}
      <StudentSidebar />

      <div className="flex-1 flex flex-col">
        {/* 2. Header */}
        <StudentHeader />

        {/* 3. Main Content Area */}
        <main className="flex-1 p-6">
          {children} 
        </main>
      </div>
    </div>
  );
}