import React from 'react';
import { TutorHeader } from '@/components/TutorHeader';
import { TutorSidebar } from '@/components/TutorSidebar';

export default function TutorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* 1. Tutor Sidebar */}
      <TutorSidebar />

      <div className="flex-1 flex flex-col">
        {/* 2. Header */}
        <TutorHeader />

        {/* 3. Main Content Area */}
        <main className="flex-1 p-6">
          {children} 
        </main>
      </div>
    </div>
  );
}